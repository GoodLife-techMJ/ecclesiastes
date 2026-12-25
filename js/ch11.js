// 傳道書第十一章：當將你的糧食撒在水面；早晨要撒你的種；光本是佳美的，眼見日光也是可悅的
import { P2, R, bg, glint, later, petals, play, refs, tween } from './kit.js';
import { passingShadow, roundAndRound, sigh, twelveHours, windTrail } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing } from './proverbstage.js';
import { chaffWind, daysGoBy, stirDust, sunrise } from './psalmland.js';
import { afloat, nightRoom, poses, sitOn, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, rainfall } from './kingdom.js';
import { harbour } from './temple.js';
import { dance } from './choir.js';
import { quake } from './battle.js';
import { rejoice } from './sanctuary.js';

async function breadUponTheWaters() {
  // 清早的海港，她把一塊一塊的餅放在水面上，看著它們漂走。太陽出來落下好多次，一艘船回來了，滿滿的都是糧食；她就再分給七個人、八個人
  harbour({ ...SKY.dawn }, { mood: 'sea', ship: at(9, 15), near: -1.2 }); const giver = role('才德的婦人', [0, -0.2], { pose: 'side', z: 1.1, label: '婦人' }), loaves = [0, 1, 2, 3].map(index => thing('bread', [0.8 + index * 0.6, 0.8 + index * 0.8], -1.4 - index * 0.3, { y: 0.1, scale: 0.6, hidden: true })), ship = thing('ship:whole', [10, 16], -3.6, { y: -0.3, scale: fit(0.4, 0.5) }); ship.rock = afloat(ship, { y: -0.3, rock: 0.05 }); loaves.forEach(loaf => afloat(loaf, { y: 0.05, rock: 0.1 })); await arrive(CENTRE, '走到清早的海港', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 1, { '撒在水面': () => { loaves.forEach((loaf, index) => later(index * 0.4, () => { loaf.show(0.5, 'splash'); const from = loaf.p.x; later(0.8, () => bg(tween(7, t => { loaf.p.x = from + t * fit(7, 13); }))); })); }, '日久必能得著': () => { bg(daysGoBy([{ ...SKY.noon }, { ...SKY.night }, { ...SKY.dawn, stars: 0 }, { ...SKY.dusk }, { ...SKY.gold }], 0.8)); later(2.6, () => { bg(tween(3, t => { ship.p.x = at(10, 16) + (at(2.6, 4) - at(10, 16)) * t; })); play('horn'); }); } }, { endHold: 5.6 });
  await tell(2, 2, { '分給七人': () => { const row = folk(...Array.from({ length: fit(4, 8) }, (_, index) => [['boy', 'widow', 'elder', 'girl', 'man', 'crone', 'youth', 'orphan'][index % 8], fit(8, 13) + index, 0.5 + index % 2 * 0.3, ['sky', 'sack', 'wool', 'sun', 'clay', 'plum', 'moss', 'dim'][index % 8], index % 4 === 0 || index % 8 === 3 ? 0.76 : 1])); row.forEach((person, index) => { person.sp = 3.4; bg(walkTo(person, at(1 + index * 0.9, 1.2 + index * 0.92), person.p.z, true).then(() => { thing('bread', person.p.x - CENTRE, 1, { y: 1.5, scale: 0.36, hidden: true }).show(0.3); person.face('down'); })); }); play('step'); }, '分給八人': () => { play('chime'); giver.face('down'); heart(giver, { power: 0.9 }); }, '災禍臨到地上': () => { skyTo('storm', 3); play('thunder'); } }, { endHold: 3.4 }); await close();
}

async function watchingTheWind() {
  // 雲滿了就下雨，樹倒在哪裡就在哪裡。田邊有個人一直抬頭看風、看雲，袋子裡的種子一粒也沒有撒；隔壁的田，已經綠了
  land('storm', 'jezreel', 'land', { hill: 0.5, grass: 380, flowers: 0, trees: ['oak', 'olive'] }); const cloud = thing('stormcloud', [0.6, 1], -3.4, { y: fit(6.6, 5.4), scale: fit(0.6, 0.9) }), tree = thing('tree:olive:2', [3, 5], -1.8, { scale: fit(0.8, 1) }), rain = rainfall(); await arrive(CENTRE, '走到烏雲底下的田');
  await tell(3, 3, { '雲若滿了雨': () => { cloud.size(1.2, 1); play('thunder'); }, '傾倒在地上': () => { rain.fall(1, 0.8); play('rain'); }, '樹若向南倒': () => { play('creak'); chaffWind(CENTRE, { seconds: 2.6, rate: 40 }); bg(tween(1.4, t => { tree.mesh.rotation.z = Math.sin(t * Math.PI * 2) * 0.12; })); }, '樹倒在何處': () => { bg(tween(0.9, t => { tree.mesh.rotation.z = -1.42 * t * t; }).then(() => { play('crash'); quake(0.12, 0.6); stirDust(tree.p.x + 2, 30, 4); })); }, '就存在何處': () => { rain.fall(0.1, 2); } }, { endHold: 1.6 });
  const fields = await changeScene(() => { land('morning', 'fields', 'pipe', { hill: 0.4, grass: 420, flowers: 0.2, trees: ['fig', 'olive'] }); const waiting = role('懶惰人', [-0.4, -0.8], { pose: 'up', z: -0.3, label: '看風的人' }), sack = thing('sack:1', [0.4, 0.2], -0.1, { scale: 0.56 }), sower = role('殷勤人', [2.2, 3.4], { pose: 'side', z: -0.8 }), stalks = wheatRows(at(2.6, 4), at(5.6, 10), { z: -2.4, rows: 2, scale: 0.6 }); void sack; stalks.forEach(stalk => { stalk.mesh.scale.y = 0.06; }); standBy(CENTRE); return { waiting, sower, stalks }; });
  await tell(4, 4, { '看風的': () => { fields.waiting.named(); roundAndRound(at(0, -0.4), { turns: 2, seconds: 5, wide: fit(2.2, 3) }); }, '必不撒種': () => { fields.sower.face('dig'); play('dig'); }, '望雲的': () => { fields.waiting.face('side'); later(0.4, () => fields.waiting.face('up')); }, '必不收割': () => { bg(tween(3, t => { fields.stalks.forEach(stalk => { stalk.mesh.scale.y = 0.06 + t * 0.94; }); })); play('rise'); later(1.4, () => fields.waiting.face('glum')); } }, { hold: 1.8, endHold: 4.4 }); await close();
}

async function howBonesAreFormed() {
  // 夜裡，風從哪裡來沒有人看見，只看見簾子動了一下。她的手放在肚子上，裡面有一個小小的光，一閃一閃，正在長大
  const chamber = nightRoom(CENTRE, { mood: 'rest', bed: fit(1.6, 2.2), lamp: fit(-1.4, -2), bright: 15, extras: true }), mother = folk(['mother', [1.6, 2.2], -1.6, 'rose'])[0], husband = folk(['father', [-0.2, -0.4], -0.8, 'clay'])[0], life = orbOfLight(at(1.6, 2.2), 1.9, -1.2, { colour: 'gold', size: 0.3 }), curtain = thing('window', [3.8, 5.6], -3, { y: 1.8, scale: fit(0.62, 0.8) }); void curtain; sitOn(mother, chamber.cot); husband.face('side'); await arrive(CENTRE, '走進安靜的夜裡');
  await tell(5, 5, { '風從何道來': () => { windTrail((t, stream) => [at(3.8, 5.6) - t * fit(9, 16), 3.4 + Math.sin(t * 7 + stream * 0.4) * 0.6, -1.4], { seconds: 4 }); play('wind'); bg(tween(2, t => { chamber.flame.k = 1 - Math.sin(t * Math.PI) * 0.6; })); }, '如何長成': () => { life.show(1.4); mother.face('sit'); for (let i = 0; i < 5; i++) later(1 + i * 0.9, () => { play('heart'); glint(life.p.x, 2.2, -1, '#ffe2a0', 6); }); }, '尚且不得知道': () => { husband.face('up'); }, '行萬事之': () => { const light = heaven(at(1.6, 2.2), { z: -2, rest: 0.001, width: 1.2 }); bg(light.to(0.4, 2.4)); play('light'); husband.face('pray'); }, '更不得知道': () => { tune([0, 2, 4, 2, 5], 0.4); } }, { hold: 2, endHold: 5 }); await close();
}

async function sowInTheMorning() {
  // 早晨撒一把，晚上也撒一把。他不知道哪一粒會長出來；下過雨，太陽曬過，早晨的發芽了，晚上的也發芽了
  land('dawn', 'jordan', 'land', { hill: 0.4, grass: 460, flowers: 0.4, trees: ['oak', 'fig'], stars: 0.3 }); const sower = role('殷勤人', [-1.2, -2.2], { pose: 'side', speed: 1.4 }), early = (P2() ? [-1, 0, 1] : [-2, -1, 0, 1]).map(dx => thing('sprout', dx, 0.7, { scale: 0.8, hidden: true })), late = (P2() ? [1.8, 2.8, 3.8] : [2.2, 3.4, 4.6, 5.8]).map(dx => thing('sprout', dx, 0.5, { scale: 0.8, hidden: true })), sow = person => { for (let i = 0; i < 36; i++) later(i * 0.05, () => sparks().emit({ x: person.p.x + 0.4, y: 1.7, z: 0.2, vx: 0.8 + R() * 1.8, vy: 0.8, g: 3.4, life: 1.1, size: 0.05, color: '#f0d898', bright: 1.1, floor: 0.8 })); play('pop'); }; await arrive(CENTRE, '走到天剛亮的田');
  await tell(6, 6, { '早晨要撒': () => { sower.named(); sunrise(4); sow(sower); bg(walkTo(sower, at(0.6, 0.8), 0)); play('step'); }, '晚上也': () => { skyTo('dusk', 1.6, { stars: 0.6 }); later(1, () => { sow(sower); bg(walkTo(sower, at(2.4, 4), 0)); play('step'); }); }, '哪一樣發旺': () => { skyTo('night', 1.6, { stars: 1.2 }); sower.face('up'); }, '早撒的': () => { skyTo('morning', 1.6); early.forEach((sprout, index) => later(index * 0.2, () => sprout.show(0.6, index ? null : 'rise'))); }, '晚撒的': () => { late.forEach((sprout, index) => later(index * 0.2, () => sprout.show(0.6, index ? null : 'rise'))); }, '兩樣都好': () => { [...early, ...late].forEach((sprout, index) => later(index * 0.1, () => sprout.size(1.5, 0.8))); sower.face('pray'); rejoice([sower], { centre: CENTRE }); tune([0, 2, 4, 5, 7, 9]); } }, { endHold: 4 }); await close();
}

async function lightIsSweet() {
  // 天亮以前的山頂，一個老人和一個孩子坐在一起等。太陽一露出來，兩個人的臉都亮了。老人知道天還會再黑，他把孩子摟得緊一點，繼續看
  land('night', 'carmel', 'psalm', { hill: 1, grass: 300, flowers: 0.6, trees: ['olive', 'olive'], stars: 1.2 }); const old = folk(['elder', [0.8, 1], -0.5, 'wool'])[0], child = folk(['girl', [1.6, 1.9], -0.4, 'sun', 0.74])[0]; old.face('sit'); child.face('sit'); refs.sky.u.sunOn.value = 0; await arrive(CENTRE, '走上看日出的山頂', { up: [4.6, 3.8] });
  await tell(7, 8, { '光本是佳美的': () => { skyTo('dawn', 2.4, { stars: 0.3 }); sunrise(6); play('bird'); }, '也是可悅的': () => { skyTo('gold', 3); [old, child].forEach(person => { bg(tween(2, t => { person.a.u.uLit.value = t * 0.25; })); }); petals(20, CENTRE, 14); tune([0, 2, 4, 7, 9]); }, '快樂多年': () => { child.face('up'); cheer([child], CENTRE); }, '黑暗的日子': () => { skyTo('dusk', 3, { stars: 0.6 }); play('low'); passingShadow({ seconds: 6 }); }, '這日子必多': () => { old.face('down'); child.face('sit'); }, '都是虛空': () => { sigh(old); heart(old, { colour: 'rose', power: 0.8 }); } }, { hold: 1.4, endHold: 3.4 }); await close();
}

async function rejoiceInYourYouth() {
  // 一群年輕人在草原上跑，跳過小溪，爬上石頭，張開手臂迎著風。跑累了，他們坐下來，抬頭看天；有人輕輕地說：這一切，上帝都看見了
  land('morning', 'pasture', 'psalm', { hill: 0.9, grass: 820, flowers: 1.4, trees: ['oak', 'olive'] }); const group = folk(...(P2() ? [['youth', -1.2, -0.4, 'azure'], ['maid', -0.2, -0.6, 'rose'], ['boy', 0.7, -0.3, 'sun', 0.86]] : [['youth', -2.4, -0.4, 'azure'], ['maid', -1.2, -0.6, 'rose'], ['youth', 0, -0.4, 'moss'], ['girl', 1.2, -0.6, 'sun', 0.86], ['boy', 2.2, -0.3, 'saffron', 0.86]])), preacher = role('傳道者', [4.6, 8.4], { pose: 'sit', z: -1.4 }); await arrive(CENTRE, '走進開滿花的草原');
  await tell(9, 9, { '當快樂': () => { preacher.named(); group.forEach((person, index) => { person.sp = 4; later(index * 0.2, () => bg(walkTo(person, person.p.x + fit(2.4, 4), person.p.z).then(() => person.face('up')))); }); play('step'); tune([0, 4, 2, 5, 7, 9], 0.18); }, '使你的心歡暢': () => { dance(group, 0.4); rejoice(group, { centre: CENTRE }); }, '心所願行的': () => { windTrail((t, stream) => [at(-6, -11) + t * fit(12, 22), 3 + Math.sin(t * 9 + stream) * 0.5, -1.4], { seconds: 3 }); play('wind'); }, '眼所愛看的': () => { for (let i = 0; i < 4; i++) later(i * 0.3, () => glide('sparrow', [at(-6, -11), 3 + i * 0.5, -2], [at(9, 16), 6 + i * 0.4, -3], { seconds: 5, scale: 0.4 })); play('bird'); }, '必審問你': () => { group.forEach(person => { person.joy = 0; person.face('up'); }); const light = heaven(at(1, 1.6), { z: -3, rest: 0.001, width: 2 }); bg(light.to(0.5, 2)); play('light'); } }, { endHold: 1.6 });
  await tell(10, 10, { '除掉愁煩': () => { group.forEach((person, index) => later(index * 0.2, () => { sigh(person, 10); heart(person, { size: 0.18, power: 0.8 }); })); }, '克去邪惡': 'chime', '幼年之時': () => { poses(group, 'sit'); }, '都是虛空的': () => { petals(40, CENTRE, 18); twelveHours(11); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [breadUponTheWaters, watchingTheWind, howBonesAreFormed, sowInTheMorning, lightIsSweet, rejoiceInYourYouth];
