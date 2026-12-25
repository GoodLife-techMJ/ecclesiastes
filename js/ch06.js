// 傳道書第六章：資財豐富，卻不能吃用；人一生虛度的日子，就如影兒經過
import { Beast, G, P2, bg, glint, later, onUpdate, play } from './kit.js';
import { passAcross, passingShadow, sigh, toBreath, twelveHours } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, thing, words } from './proverbstage.js';
import { skyTo, tune } from './psalmthings.js';
import { birdSettles, orbOfLight } from './psalmstories.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { roofHouse } from './town.js';
import { gloomAround } from './kingdom.js';
import { ivoryHouse } from './temple.js';

async function cannotEnjoyIt() {
  // 桌子滿到放不下，他想伸手拿，手卻一直搆不到；門開了，一群不認識的人走進來，坐下，把東西都吃完了
  ivoryHouse({ centre: CENTRE, throne: at(4, 7), mood: 'hold' }); const table = thing('longtable', [1.4, 2], -1.1, { scale: fit(0.56, 0.7) }), dishes = [['roast', [0.6, 0.8], 0.44], ['greatcup', [2.6, 3.8], 0.2], ['goldapples', [1.6, 2.2], 0.36]].map(([art, spot, scale]) => thing(art, spot, -0.9, { y: fit(2.15, 2.5), scale })), man = role('富足人', [-0.6, -0.9], { pose: 'side' }), chest = thing('goldchest', [3.4, 5.4], -1.2, { scale: 0.6 }); void table; void chest; await arrive(CENTRE, '走進象牙的屋子');
  await tell(1, 2, { '一宗禍患': 'low', '重壓在人身上': () => { gloomAround(man, 1); play('thud'); }, '資財、豐富': () => { man.named(); dishes.forEach((dish, index) => later(index * 0.2, () => glint(dish.p.x, dish.p.y + 0.4, -0.6, '#ffe2a0', 10))); }, '一樣都不缺': () => { play('chime'); }, '不能吃用': () => { bg(walkTo(man, at(0, -0.2), -0.5).then(() => { man.face('up'); dishes.forEach(dish => dish.to(dish.p.x + fit(0.5, 0.8), dish.p.y, 0.8)); play('creak'); later(1, () => man.face('glum')); })); }, '外人來吃用': () => { folk(['stranger', [7, 12], -0.4, 'dim'], ['man', [8, 13.2], -0.6, 'moss'], ['merchant', [9, 14.4], -0.4, 'plum']).forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(1.4 + index * 0.9, 1.4 + index * 1.4), -0.4, true).then(() => { person.face('up'); dishes[index].hide(0.8); play('pop'); })); }); play('step'); }, '這是虛空': () => { sigh(man); }, '也是禍患': () => { man.face('glum'); } }, { hold: 1.2, endHold: 3 }); await close();
}

async function aQuietStar() {
  // 夜裡的山坡，一顆很小的星，沒有聲音，慢慢滑過去，不見了。底下的老人有一百個兒子，兩千年的歲數，卻一直睡不著；兩條路最後走到同一座山後面
  land('deepnight', 'mamre', 'grief', { hill: 1, grass: 300, flowers: 0.2, trees: ['oak', 'oak'], stars: 2.4 }); const old = folk(['elder', [1, 1.4], -0.6, 'wool'])[0], preacher = role('傳道者', [-1, -1.6], { pose: 'side' }), star = orbOfLight(at(-4.6, -8), fit(7.6, 5.6), -4, { colour: 'blue', size: fit(0.3, 0.36), hidden: true }); star.show?.(0.1); await arrive(CENTRE, '走上夜裡的山坡', { up: [4.6, 3.8] });
  await tell(3, 3, { '生一百個兒子': () => { old.named?.(); const sons = passAcross(Array.from({ length: fit(5, 9) }, (_, index) => [['youth', 'man', 'boy', 'father', 'son'][index % 5], ['moss', 'clay', 'sky', 'ochre', 'teal'][index % 5], index % 5 === 2 ? 0.72 : 1]), { z: -1.9, gap: 1, speed: 2.6 }); void sons; play('step'); }, '年日甚多': 'low', '不得滿享福樂': () => { old.face('glum'); sigh(old); }, '不得埋葬': 'wind', '比他倒好': () => { preacher.face('up'); } }, { endHold: 1.4 });
  await tell(4, 6, { '虛虛而來': () => { star.show?.(1.4); bg(star.go(at(5, 9), fit(8.4, 6), 15)); }, '暗暗而去': 'star', '被黑暗遮蔽': () => { skyTo('deepnight', 2, { stars: 1.2 }); }, '沒有見過天日': 'breath', '倒享安息': () => { tune([0, 2, 0], 0.7, 0.5); preacher.face('pray'); }, '再活千年': () => { old.face('sit'); }, '一個地方去嗎': () => { star.fade(2); preacher.face('bow'); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function allForTheMouth() {
  // 磨坊裡，驢子拉著磨轉了一圈又一圈，麥子倒進去，漏斗一直是空的。窗外有一隻小鳥停在枝子上；他抬頭看見了，就笑了
  land('gold', 'shephelah', 'pipe', { hill: 0.7, grass: 300, flowers: 0.2, trees: ['olive', 'fig'] }); roofHouse(at(0.6, 0.6), { scale: fit(0.7, 0.86) }); const mill = thing('grindmill', [1.6, 2.4], -1, { scale: 0.86 }), donkey = new Beast('donkey', at(3.2, 4.6), -0.6, { s: 0.8, flip: true, sp: 1.2 }), worker = role('殷勤人', [0, -0.2], { pose: 'side' }), bowl = thing('handbowl:2', [0.7, 0.8], -0.1, { y: 1.3, scale: 0.6 }); donkey.t = 0; void mill; onUpdate(() => { donkey.p.x = at(3.2, 4.6) + Math.sin(G.time * 0.7) * fit(0.4, 0.8); }); await arrive(CENTRE, '走進磨麥子的地方');
  await tell(7, 8, { '都為口腹': () => { worker.named(); play('rumble'); worker.face('dig'); }, '不知足': () => { bowl.setArt('handbowl:1'); play('low'); later(0.8, () => { bowl.setArt('handbowl:2'); play('pop'); }); later(1.8, () => { bowl.setArt('handbowl:1'); play('low'); }); }, '甚麼長處呢': () => { worker.face('glum'); }, '知道如何行': () => { worker.face('side'); } }, { hold: 1.1 });
  await tell(9, 9, { '眼睛所看的': () => { bg(birdSettles('sparrow', [at(-5, -9), 6, -2], [at(-1, -1.8), 2.4, -0.8])); play('bird'); worker.face('side', true); }, '比心裡妄想的': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => { const dream = thing(['goldcrown', 'goldapples', 'roast'][index], [1.8 + index * 0.9, 2.6 + index * 1.5], -0.4, { y: fit(4.4, 4), scale: 0.4, hidden: true }); dream.show(0.5, null); later(1.2, () => bg(toBreath([dream]))); })); }, '倒好': () => { worker.face('up'); heart(worker, { power: 0.8 }); tune([0, 2, 4, 5]); }, '也是捕風': 'wind' }, { endHold: 2.8 }); await close();
}

async function likeAShadow() {
  // 傍晚的草原，日晷的影子越拉越長。一朵雲的影子從草地上滑過去，滑過羊，滑過樹，滑過他們兩個人，然後就不見了
  land('dusk', 'pasture', 'strings', { hill: 1, grass: 700, flowers: 0.6, trees: ['olive', 'oak'], stars: 0.3 }); const preacher = role('傳道者', [0.6, 0.8], { pose: 'side' }), dial = thing('sundial', [2, 3], -0.7, { scale: 0.86 }), herd = (P2() ? [3.8] : [5.2, 7]).map((dx, index) => { const sheep = new Beast('sheep', CENTRE + dx, -1.2 - index * 0.5, { s: 0.74 }); sheep.t = 999; return sheep; }), cloud = thing('cloud:2', [-8, -13], -4, { y: fit(8, 6), scale: fit(0.6, 0.8) }); void dial; await arrive(CENTRE, '走到傍晚的草原');
  await tell(10, 11, { '早已起了名': () => { herd.forEach(sheep => glint(sheep.p.x, 1.5, -0.8, '#ffe2a0', 8)); play('sheep'); }, '力大的相爭': () => { preacher.named(); play('thunder'); preacher.face('up'); }, '虛浮的事': () => { words(preacher, [at(3, 5), 4.4, -1], 'many', { count: 30 }); }, '甚麼益處呢': () => { sigh(preacher); } }, { hold: 1.2 });
  await tell(12, 12, { '虛度的日子': () => { cloud.to(at(8, 13), fit(8, 6), 8); passingShadow({ seconds: 8 }); play('wind'); }, '如影兒經過': () => { glide('stork:fly', [at(-6, -10), 5.4, -3], [at(9, 16), 7.2, -5], { seconds: 7, scale: 0.5 }); passingShadow({ seconds: 6, wide: 1, deep: 0.5, z: 0.6 }); }, '與他有益呢': () => { preacher.face('glum'); }, '誰能告訴他': () => { skyTo('ember', 3); }, '有甚麼事呢': () => { preacher.face('up'); twelveHours(6); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [cannotEnjoyIt, aQuietStar, allForTheMouth, likeAShadow];
