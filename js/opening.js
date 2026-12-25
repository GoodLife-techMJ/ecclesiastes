// 開場畫面：天亮以前的海邊，一輪很大的日頭才露出一半，書名刻在日頭裡面。點一下，日頭從海上升起來，十二個時辰一格一格亮；章節清單出現時，日頭移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { refs, stage } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { NOISE, later } from './kit.js';
import { cast } from './actors.js';
import { SKY } from './skies.js';
import { wideWater } from './psalmthings.js';
import { letterDots } from './ashheap.js';
import { vapour, windTrail } from './undersun.js';

const TITLE = BOOK.name, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 海上的日頭 ═════════
const BEFORE = { ...SKY.night, top: '#0c1038', mid: '#34285c', bot: '#a8586c', fog: '#4c3c68', key: '#e0a8a8', hemi: '#a8a0d8', hemiI: 0.86, keyI: 0.8, stars: 1.1, deep: '#141c48', shallow: '#6c4070', glow: '#d08070', refl: 0.6 };
const RISEN = { ...SKY.dawn, top: '#4c78c4', mid: '#f4b48c', bot: '#ffe0a8', fog: '#f0c0a0', key: '#ffd8a0', hemi: '#ffe8d8', hemiI: 1.2, keyI: 1.8, stars: 0, deep: '#2c5c94', shallow: '#f0b08c', glow: '#ffe0a0', refl: 0.8, bloom: 0.3 };
const LETTER = { dim: new T.Color('#ffd9a0'), lit: new T.Color('#2c0804') };
const DISC_FRAGMENT = `varying vec2 vAt;uniform float glow,clock,cells;${NOISE}void main(){vec2 p=(floor(vAt*cells)+.5)/cells*2.-1.;float r=length(p);if(r>1.)discard;float band=clamp((p.y+1.)*.5+(vn(vec2(p.x*3.+clock*.12,p.y*6.-clock*.2))-.5)*.16,0.,1.);band=floor(band*9.)/8.;vec3 dim=mix(vec3(.72,.27,.27),vec3(.34,.16,.36),band),lit=mix(vec3(.74,.2,.06),vec3(.86,.5,.12),band);vec3 c=mix(dim,lit,glow);c+=(step(.93,r)*.16)*mix(vec3(.6,.3,.3),vec3(.2,.2,.1),glow);gl_FragColor=vec4(c,1.);}`;
// 書名：一個點一塊小方塊，日頭亮起來的時候，從淡金色變成深紅色，兩種時候都看得清楚
function sunWithName(text, radius) {
  const { dots, width, height } = letterDots([text]), unit = radius * 1.56 / width, group = new T.Group(), uniforms = { glow: { value: 0 }, clock: { value: 0 }, cells: { value: 104 } }, disc = new T.Mesh(new T.PlaneGeometry(radius * 2, radius * 2), new T.ShaderMaterial({ uniforms, vertexShader: 'varying vec2 vAt;void main(){vAt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: DISC_FRAGMENT }));
  const blocks = new T.InstancedMesh(new T.PlaneGeometry(unit * 0.98, unit * 0.98), new T.MeshBasicMaterial({ color: 0xffffff, fog: false }), dots.length), place = new T.Object3D(), tone = new T.Color(), middle = Math.min(radius * 0.3, radius * 0.92 - unit * height); dots.forEach(([dx, dy], index) => { place.position.set(dx * unit, middle + dy * unit, 0.1); place.updateMatrix(); blocks.setMatrixAt(index, place.matrix); blocks.setColorAt(index, LETTER.dim); }); blocks.frustumCulled = false; blocks.renderOrder = 3; group.add(disc, blocks);
  const marks = Array.from({ length: 12 }, (_, index) => { const angle = Math.PI * (0.96 - index / 11 * 0.92), mark = new T.Mesh(new T.PlaneGeometry(unit * 1.5, unit * 1.5), new T.MeshBasicMaterial({ color: '#8c6480', fog: false })); mark.position.set(Math.cos(angle) * radius * 1.14, Math.sin(angle) * radius * 1.14, 0); mark.rotation.z = Math.PI / 4; group.add(mark); return mark; });
  stage.add(group); onUpdate(dt => { uniforms.clock.value += dt; });
  return { group, marks, middle, titleHigh: unit * height, titleWide: unit * width, light(share) { uniforms.glow.value = share; const change = Math.min(1, Math.max(0, (share - 0.3) / 0.3)); dots.forEach((_, index) => blocks.setColorAt(index, tone.copy(LETTER.dim).lerp(LETTER.lit, change))); blocks.instanceColor.needsUpdate = true; } };
}
export function openingScene() {
  start(); const tall = view.portrait, low = view.h < 480, lift = tall ? (view.h < 680 ? 0.05 : 0) : low ? 0.12 : 0.04; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  wideWater(BEFORE, { mood: 'still', near: -0.4 }); setMood('still'); refs.sky.u.moonOn.value = 0; refs.sky.u.sunOn.value = 0;
  spawn(MIDDLE - (tall ? 1.7 : 3), 1.6, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  const old = cast('傳道者', MIDDLE + (tall ? 1.7 : 3), { z: 1.7, face: 'sit' }); old.a.flip = false;
  // 日頭多大：量出海平線在畫面多高、上面還有多少空位
  const FAR = -46, sea = spot(0, FAR), top = (parseFloat(getComputedStyle($('cover')).paddingTop) || 20) + (tall ? 18 : 6), room = sea.py - top - lift * view.h, pixels = Math.min(room / 1.86, view.w * (tall ? 0.42 : 0.24)), radius = pixels / sea.u, sun = sunWithName(TITLE, radius), from = radius * 0.02, to = Math.min(radius * 0.62, room / sea.u - radius * 1.2); sun.group.position.set(MIDDLE, from, FAR); const height = { y: from };
  onUpdate(dt => { sun.group.position.y = height.y; if (R() < dt * 16) { const z = -3 - R() * 16; P().emit({ x: MIDDLE + (R() - 0.5) * (1.6 - z * 0.24), y: 0.12, z, vy: 0.1, life: 1.2, size: 0.07, color: R() < 0.5 ? '#ffd890' : '#ff9c70', bright: 1.1 }); } });
  let next = 1; onUpdate(dt => { next -= dt; if (next > 0) return; next = 2.6; vapour(MIDDLE + (R() - 0.5) * (tall ? 6 : 16), 0.2, -3 - R() * 3, { count: 4, wide: tall ? 2.6 : 4, high: 0.3, drift: 0.5, seconds: 2, power: 0.4 }); });
  dawn(1.6); later(1, () => play('wind')); let risen = false;
  const reveal = () => { if (risen) return; risen = true; bg(tween(3.4, t => { height.y = lerp(from, to, t * t * (3 - 2 * t)); }, t => t)); bg(tween(2.8, t => sun.light(t), t => t)); sun.marks.forEach((mark, index) => later(0.4 + index * 0.2, () => { mark.material.color.set('#ffe08c'); play(index < 11 ? 'pop' : 'chime'); })); bg(tweenEnv(RISEN, 3.4)); play('light'); later(0.8, () => windTrail((t, stream) => [MIDDLE - 12 + t * 24, 3 + Math.sin(t * 8 + stream * 0.5) * 0.7, -1.5 - stream * 0.3], { seconds: 3.4 })); later(1.6, () => old.face('up')); later(2.6, () => { play('bird'); setMood('psalm'); }); };
  return { reveal, enter: () => { reveal(); if (low) bg(tween(0.6, t => { old.a.u.uBirth.value = Math.max(0.001, 1 - t); old.a.mesh.visible = t < 1; })); const shown = to + radius; const above = shown + radius * 0.16, tallness = shown * (tall ? 1.5 : 1.2); return dock({ y: above - tallness / 2, z: FAR, w: radius * 2.4, h: tallness }, 1.9); } };
}
