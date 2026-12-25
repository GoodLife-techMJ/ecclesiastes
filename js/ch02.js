// 傳道書第二章：以喜樂試試你；我為自己動大工程；人莫強如吃喝，且在勞碌中享福
import { Actor, Beast, P2, bg, glint, glow, later, petals, play } from './kit.js';
import { hoard, mistBank, passAcross, sigh, slipsAway, toBreath, twelveHours, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, raise, role, thing } from './proverbstage.js';
import { chaffWind, stirDust } from './psalmland.js';
import { gush, nightRoom, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { growingVine, tangledThought } from './psalmstories.js';
import { growUp } from './psalmseasons.js';
import { tremble, walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, roofHouse } from './town.js';
import { shoulder } from './handy.js';
import { cheer, royalHall } from './kingdom.js';
import { harpNotes } from './elah.js';
import { lampFor } from './citadel.js';
import { dance } from './choir.js';
import { rejoice } from './sanctuary.js';

async function testedWithPleasure() {
  // 王宮裡點滿了燈，大家笑啊，喝啊，跳啊。笑聲停下來的時候，他一個人看著杯子，杯裡只剩下一縷霧氣
  royalHall({ throne: at(3.6, 6) }); const king = role('作王的傳道者', [0.4, 0.6], { pose: 'down' }), dancers = folk(...(P2() ? [['girl', 1.6, -0.5, 'rose'], ['youth', 2.8, -0.7, 'saffron'], ['woman', 4, -0.5, 'teal']] : [['girl', -1.6, -1, 'rose'], ['youth', 2, -0.5, 'saffron'], ['woman', 3.4, -0.8, 'teal'], ['man', 4.8, -0.5, 'moss'], ['girl', 6.2, -0.8, 'sun']])), cup = thing('greatcup', [-0.5, -0.8], -0.2, { y: 1.3, scale: 0.2 }); dancers.forEach(person => { person.joy = 0.2; }); dance(dancers, 0.3); await arrive(CENTRE, '走進王宮的筵席');
  await tell(1, 2, { '我心裡說': () => { king.named(); }, '以喜樂試試你': () => { dancers.forEach(person => { person.joy = 1.4; }); cheer(dancers, CENTRE); play('cymbal'); tune([0, 4, 7, 4, 9, 7], 0.18); }, '這也是虛空': () => { dancers.forEach(person => { person.joy = 0; person.face('down'); }); sigh(king); }, '我指嬉笑說': () => { dancers.forEach(person => { person.joy = 1; }); play('say6'); }, '這是狂妄': () => { king.face('side', true); play('low'); }, '有何功效呢': () => { dancers.forEach((person, index) => later(index * 0.3, () => { person.joy = 0; bg(toBreath([person], { seconds: 1.2 })); })); } }, { hold: 1.3, endHold: 2.2 });
  await tell(3, 3, { '用酒使我肉體舒暢': () => { cup.show(0.5, 'splash'); king.face('side', true); }, '以智慧引導我': () => { heart(king, { power: 0.8 }).beat(); king.face('up'); }, '持住愚昧': () => { bg(toBreath([cup])); }, '當行何事為美': () => { king.face('glum'); tune([0, 2, 1]); } }, { endHold: 2 }); await close();
}

async function greatWorks() {
  // 他往前走，手一指，房子立起來；再一指，葡萄園一排一排長出來；水池亮了，小樹苗喝飽了水
  land('morning', 'orchard', 'land', { hill: 0.8, grass: 560, flowers: 0.8, trees: ['fig', 'fig'] }); const king = role('作王的傳道者', [-1.6, -2.4], { pose: 'side' }), house = roofHouse(at(1.2, 0.4), { scale: fit(0.72, 0.9), railed: true }), second = P2() ? null : roofHouse(CENTRE + 6.6, { scale: 0.8 }), vines = (P2() ? [2.4, 4] : [3, 5.4, 7.8]).map(dx => growingVine(CENTRE + dx, -1.7, { scale: fit(0.4, 0.56) })); [house, second].filter(Boolean).forEach(home => { home.mesh.visible = false; }); vines.forEach(vine => { vine.mesh.visible = false; }); await arrive(CENTRE, '走到王要動工的地方');
  await tell(4, 4, { '動大工程': () => { king.named(); play('horn'); }, '建造房屋': () => { raise(house, 1.4); if (second) later(0.6, () => raise(second, 1.4)); }, '栽種葡萄園': () => { vines.forEach((vine, index) => later(index * 0.4, () => { vine.mesh.visible = true; vine.grow(2); play('rise'); })); } }, { endHold: 2.4 });
  const garden = await changeScene(() => { land('gold', 'orchard', 'psalm', { hill: 0.5, grass: 420, flowers: 1, trees: ['fig', 'olive', 'fig', 'fig'] }); const kinds = ['tree:fig:1', 'tree:olive:2', 'streamtree:2', 'tree:fig:3'], trees = (P2() ? [-1.4, 1, 3.6] : [-6.4, -2, 3, 7.4]).map((dx, index) => { const tree = new Actor(kinds[index], CENTRE + dx, -3.4, { scale: kinds[index].startsWith('stream') ? fit(0.5, 0.66) : fit(0.8, 1) }); tree.mesh.visible = false; return tree; }), pool = thing('cistern', [1.8, 2.6], -0.9, { scale: fit(0.8, 1), hidden: true }), spring = gush(at(1.8, 2.6), -0.7, { y: fit(2.2, 2.5), strength: 0.5 }), sprouts = [[-0.4, -1], [0.4, 0.2], [2.9, 4.6], [3.8, 6]].map(spot => thing('sprout', spot, 0, { scale: 0.7, hidden: true })), king2 = role('作王的傳道者', [-1.6, -2.6], { pose: 'side' }); void king2; standBy(CENTRE); return { trees, pool, spring, sprouts }; });
  await tell(5, 6, { '修造園囿': () => { garden.sprouts.forEach((sprout, index) => later(index * 0.2, () => sprout.show(0.6))); }, '各樣果木樹': () => { garden.trees.forEach((tree, index) => later(index * 0.4, () => { bg(growUp(tree, 1.6)); play('rise'); })); }, '挖造水池': () => { garden.pool.show(0.8, 'dig'); garden.spring.open(1, 1); }, '嫩小的樹木': () => { garden.sprouts.forEach((sprout, index) => later(index * 0.2, () => { sprout.size(1.5, 1); glint(sprout.p.x, 1.4, 0.2, '#a8e8ff', 10); })); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function prosperedMoreThanAll() {
  // 僕婢、牛羊、金銀、唱歌的人，一樣一樣走進來，堆得比人還高。他回頭一看，風吹過來，全都散成霧氣，只剩他一個人
  land('gold', 'goodland', 'city', { hill: 0.7, grass: 420, flowers: 0.4, trees: ['olive', 'fig'] }); const king = role('作王的傳道者', [-1.4, -2.2], { pose: 'side' }), herd = (P2() ? [['cowfat', 3.8], ['sheep', 2.4]] : [['cowfat', 7.4], ['ox', 5.4], ['sheep', 3.8], ['sheep', 2.6]]).map(([kind, dx], index) => { const beast = new Beast(kind, CENTRE + dx + 12, -1.8 - index % 2 * 0.7, { s: 0.8, flip: true, sp: 3 }); beast.t = 999; beast.home = CENTRE + dx; return beast; }); await arrive(CENTRE, '走到王數算產業的地方');
  await tell(7, 9, { '我買了僕婢': () => { king.named(); passAcross([['servant', 'ash'], ['handmaid', 'rose'], ['servant', 'moss'], ['maid', 'sky']], { from: fit(7, 12.5), to: fit(-8, -13.5), z: -2.2, speed: 2.4 }); play('step'); }, '牛群羊群': () => { herd.forEach((beast, index) => later(index * 0.3, () => { beast.t = 0; bg(beast.go(beast.home, beast.p.z)); })); play('sheep'); }, '積蓄金銀': () => { king.heap = hoard([0.6, 0.6], -0.6, { stage: 2, scale: fit(0.5, 0.6) }); play('pop'); }, '各省的財寶': () => { king.heap.to(4); }, '唱歌的男女': () => { king.band = folk(['singer', [3.2, 4.4], -0.6, 'linen'], ['singerb', [4.1, 5.5], -0.7, 'rose'], ['singerc', [4.8, 6.6], -0.6, 'sky']); harpNotes(king.band[0]); play('harp'); tune([0, 2, 4, 7, 9]); }, '妃嬪': () => { king.ladies = folk(['lady', [1.8, 1.8], -1.4, 'lilac'], ['queen', [2.8, 3], -1.6, 'teal']); }, '日見昌盛': () => { king.heap.to(5); play('horn'); }, '仍然存留': () => { heart(king, { power: 0.8 }); } }, { hold: 0.9 });
  await tell(10, 11, { '凡我眼所求的': () => { king.face('up'); }, '沒有禁止': () => { petals(40, CENTRE, 14); play('chime'); }, '所得的分': () => { king.face('down'); }, '後來，我察看': () => { king.face('side'); play('low'); skyTo('mist', 3); }, '誰知都是虛空': () => { bg(toBreath([king.heap.shown(), king.ladies, king.band], { gap: 0.2 })); }, '都是捕風': () => { herd.forEach((beast, index) => later(index * 0.2, () => bg(toBreath([beast], { seconds: 1.2 })))); chaffWind(CENTRE, { seconds: 3, rate: 50 }); }, '毫無益處': () => { king.face('glum'); sigh(king); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function lightAndDarkness() {
  // 夜路上，一個人提著燈，一個人摸黑走。燈照得很清楚，哪裡有石頭，哪裡有坑；可是走到最後，兩個人都到了同一座霧氣的谷口
  land('deepnight', 'mizpah', 'hold', { hill: 1.2, grass: 200, flowers: 0, trees: ['olive', 'olive'], stars: 1.4 }); const valley = mistBank([4.4, 7.4], -0.8, { wide: 3.4, high: 3, k: 0, drift: -0.1 }), wise = role('智慧人', [-0.4, -1.2], { pose: 'side', z: -0.4 }), fool = role('愚昧人', [-1.6, -2.8], { pose: 'side', z: -1.3 }), preacher = role('傳道者', [3.8, 7], { pose: 'side', left: true, z: -1 }), light = lampFor(wise, { strength: 1.1 }), stones = [thing('rock:2', [1, 0.8], -1.2, { scale: 0.4 }), thing('rock:4', [2.4, 3.2], -0.5, { scale: 0.36 })]; void light; void stones; glow(CENTRE, 2.6, 1, () => 0.8, { c: '#ffc070', dist: 10, k: 12 }); await arrive(CENTRE, '走到晚上的路上');
  await tell(12, 13, { '我轉念觀看': () => { preacher.named(); }, '還能做甚麼呢': 'breath', '早先所行的': 'step', '智慧勝過愚昧': () => { wise.named(); fool.named(); bg(walkTo(wise, at(0.6, 1), -0.4)); play('step'); }, '光明勝過黑暗': () => { glint(wise.p.x, 1.8, 0, '#ffe2a0', 30); play('light'); } }, { hold: 0.9 });
  await tell(14, 15, { '眼目光明': () => { bg(walkTo(wise, at(1.7, 2.2), -0.2)); }, '在黑暗裡行': () => { bg(walkTo(fool, at(0.5, 0.2), -1.2).then(() => { play('thud'); tremble([fool], 0.12); fool.face('glum'); stirDust(fool.p.x, 14, 1); })); }, '都必遇見': () => { [wise, fool].forEach((person, index) => bg(walkTo(person, at(2.6 - index * 0.8, 4.6 - index * 1.1), -0.6))); valley.to(0.9, 1); play('low'); }, '我也必遇見': () => { preacher.face('glum'); }, '更有智慧呢': () => { sigh(preacher); } }, { hold: 1.1 });
  await tell(16, 17, { '永遠無人記念': () => { valley.to(1, 0.5); vapour(at(2.6, 4), 0.8, 0.2, { count: 20, wide: 3, high: 2, drift: -0.1, seconds: 3 }); }, '都被忘記': () => { wise.leave(2.4); fool.leave(2.4); play('breath'); }, '我所以恨惡生命': () => { preacher.face('glum'); skyTo('storm', 3, { stars: 0 }); valley.to(0, 2); play('wind'); }, '都是虛空': () => { sigh(preacher); }, '都是捕風': () => { slipsAway(preacher); } }, { hold: 1, endHold: 2.8 }); await close();
}

async function leftToAnother() {
  // 半夜，滿屋子都是他一輩子攢下來的東西。他坐在床邊睡不著，看見門口站著一個影子：那個人會接手這一切，是智慧還是愚昧，沒有人知道
  const chamber = nightRoom(CENTRE, { mood: 'grief', bed: fit(-0.2, -0.4), lamp: fit(-1.8, -2.4), bright: 16, extras: false }), king = role('作王的傳道者', [0, 0], { z: -1.6 }), goods = [['goldheap:3', [1.7, 2.6], 0.5], ['goldchest', [2.8, 4.2], 0.6], ['scrollpile:3', [3.9, 5.8], 0.56], ['clothroll:1', [2.4, 3.4], 0.6]].map(([art, spot, scale], index) => thing(art, spot, -1.6 + index % 2 * 0.6, { scale })), heir = shades([['youth', at(5, 8), -0.5, 'dim']], { hidden: true })[0]; sitOn(king, chamber.cot); heir.face('side', true); await arrive(CENTRE, '走進半夜還亮著燈的房間');
  await tell(18, 19, { '我恨惡一切的勞碌': () => { king.named(); king.face('sit'); play('low'); }, '留給': () => { heir.appear(1.4); }, '是智慧是愚昧': () => { heir.a.mat.color.set('#a8c8f0'); later(1, () => heir.a.mat.color.set('#c08098')); }, '誰能知道': 'breath', '管理我勞碌所得的': () => { bg(walkTo(heir, at(3.4, 5.2), -0.4, true)); play('step'); }, '用智慧所得的': () => { goods.forEach((good, index) => later(index * 0.2, () => glint(good.p.x, 1.6, -0.6, '#ffe2a0', 8))); }, '這也是虛空': () => sigh(king) }, { hold: 1.1 });
  await tell(20, 23, { '心便絕望': () => { bg(chamber.flame.to(0.5, 2)); play('low'); }, '未曾勞碌的人': () => { goods.forEach((good, index) => later(index * 0.35, () => { good.to(good.p.x + fit(4, 7), 1, 1.4); play('pop'); })); bg(walkTo(heir, at(8, 13), -0.4)); }, '也是大患': 'thud', '得著甚麼呢': () => { king.face('sit'); }, '日日憂慮': () => { for (let i = 0; i < 3; i++) later(i * 0.6, () => sigh(king, 14)); }, '夜間心也不安': () => { const knot = tangledThought(at(0, -0.4), fit(4.8, 4.4), { size: fit(1, 1.3) }); void knot; play('low'); } }, { hold: 1.1, endHold: 3 }); await close();
}

async function fromTheHandOfGod() {
  // 天亮了，他走出王宮，走到一戶做工的人家。一塊餅、一碗湯、一家人，流了一天的汗坐下來吃飯。他也坐下來，光從上面照著桌子
  land('dusk', 'bethlehem', 'rest', { hill: 0.8, grass: 480, flowers: 0.5, trees: ['fig', 'olive'], stars: 0.3 }); roofHouse(at(3.4, 6), { scale: fit(0.7, 0.9) }); const table = thing('longtable', [1.1, 1.6], -0.9, { scale: fit(0.5, 0.62) }), family = folk(['father', [-0.2, -0.6], -0.8, 'clay'], ['mother', [2.4, 3.8], -0.8, 'rose'], ['boy', [0.7, 1], 0.1, 'sky', 0.72], ['girl', [1.6, 2.2], 0.1, 'sun', 0.7]), preacher = role('傳道者', [-1.6, -2.4], { pose: 'side' }); void table; poses(family, 'sit'); await arrive(CENTRE, '走到做工的人家門口');
  await tell(24, 25, { '人莫強如吃喝': () => { preacher.named(); thing('bread', [0.7, 1], 0.4, { y: 1.5, scale: 0.6, hidden: true }).show(0.6); thing('greens', [1.7, 2.4], 0.4, { y: 1.45, scale: 0.6, hidden: true }).show(0.6); }, '在勞碌中享福': () => { family.forEach(person => person.face('down')); rejoice(family, { centre: at(1.1, 1.6) }); }, '出於　神的手': () => { const light = heaven(at(1.1, 1.6), { z: -1.6, rest: 0.001, width: 1.8 }); bg(light.to(0.7, 2)); play('light'); preacher.face('up'); }, '誰能勝過我呢': () => { bg(walkTo(preacher, at(-0.9, -1.7), 0).then(() => preacher.face('sit'))); } }, { hold: 1.4 });
  await tell(26, 26, { '智慧、知識': () => { heart(family[0], { power: 0.8 }); heart(family[1], { power: 0.8 }); play('chime'); }, '惟有罪人': () => { passAcross([['wealthy', 'dim'], ['merchant', 'ash']], { from: fit(7, 12), to: fit(-8, -13), z: -2.6, shade: true }).forEach(person => shoulder(person, 'sack:1')); play('low'); }, '所喜悅的人': 'pop', '也是捕風': () => { twelveHours(2); tune([0, 2, 4, 5]); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [testedWithPleasure, greatWorks, prosperedMoreThanAll, lightAndDarkness, leftToAnother, fromTheHandOfGod];
