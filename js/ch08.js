// 傳道書第八章：人的智慧使他的臉發光；各樣事務成就都有時候和定理；人查不出日光之下所做的事
import { G, R, bg, glint, glow, later, onUpdate, play, tween } from './kit.js';
import { mistBank, passAcross, passingShadow, sigh, slipsAway, toBreath, twelveHours } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, sparks, thing } from './proverbstage.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { tangledThought } from './psalmstories.js';
import { dice } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire, village } from './town.js';
import { shoulder } from './handy.js';
import { gloomAround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { cedarHall, palaceRoof } from './citadel.js';
import { enthroned } from './persia.js';
import { farLights } from './battle.js';
import { rejoice } from './sanctuary.js';

async function wisdomMakesTheFaceShine() {
  // 王宮的廊下，每個人都低著頭，臉色很沉。智慧人想通了一件事，抬起頭來，臉亮了，旁邊的人也跟著鬆了一口氣。王說話的時候，他站得穩穩的，沒有急著走開
  cedarHall({ throne: at(3.6, 5.8), mood: 'city' }); const king = enthroned(role('國王', [3.6, 5.8]), at(3.6, 5.8), -1.6), sage = role('智慧人', [0.4, 0.6], { pose: 'glum' }), others = folk(['judge', [-0.8, -1.4], -1, 'ash'], ['scribe', [1.7, 2.6], -1.1, 'sky']), restless = folk(['officer', [2.6, 4], -0.4, 'crimson'])[0]; poses(others, 'glum'); restless.face('side', true); await arrive(CENTRE, '走進王宮');
  await tell(1, 1, { '誰如智慧人呢': 'breath', '事情的解釋': () => { sage.named(); const knot = tangledThought(at(0.4, 0.6), fit(4.6, 4.2), { size: fit(0.9, 1.1) }); sage.knot = knot; }, '使他的臉發光': () => { const line = sage.knot.untie(1.2); later(2.2, () => bg(tween(1, t => { line.u.k.value = 1 - t; }))); sage.face('down'); bg(tween(1.4, t => { sage.a.u.uLit.value = t * 0.13; })); glow(sage.p.x, 2.2, 0.8, () => 1, { c: '#ffd890', dist: 6, k: 3 }); glint(sage.p.x, 2.2, 0, '#ffe8b0', 30); play('light'); }, '暴氣改變': () => { others.forEach((person, index) => later(index * 0.4, () => person.face('down'))); tune([0, 2, 4, 5]); } }, { endHold: 1.4 });
  await tell(2, 4, { '遵守王的命令': () => { king.named(); play('horn'); }, '理當如此': () => { sage.face('pray'); }, '不要急躁離開': () => { bg(walkTo(restless, at(7, 12), -0.4)); play('step'); }, '不要固執行惡': 'thud', '自己的心意而行': () => { king.face('up'); }, '本有權力': () => { king.face('sit'); others.forEach(person => person.face('bow')); play('drum'); }, '你做甚麼': () => { sage.face('bow'); play('low'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function aTimeAndAWay() {
  // 沙漏的沙一直往下漏。農夫看看天，等到對的那一天才撒種；船家等到風順了才開船。只有風，誰也抓不住；日子到了，誰也留不住
  land('dawn', 'jezreel', 'rest', { hill: 0.5, grass: 520, flowers: 0.4, trees: ['oak', 'olive'], stars: 0.4 }); const glass = thing('sandglass', [2.4, 3.6], -0.9, { scale: fit(0.7, 0.86) }), sower = role('殷勤人', [0, -0.2], { pose: 'up' }), sprouts = [-1, -0.2, 0.6, 1.4].map(dx => thing('sprout', dx, 0.6, { scale: 0.7, hidden: true })), sand = { k: 1 }; onUpdate(dt => { if (sand.k && R() < dt * 26) sparks().emit({ x: glass.p.x + (R() - 0.5) * 0.06, y: glass.p.y + glass.h * 0.5, z: -0.8, vy: -1.2, life: 0.7, size: 0.05, color: '#ffd880', bright: 1.3 }); }); await arrive(CENTRE, '走到田邊的沙漏旁邊');
  await tell(5, 6, { '遵守命令的': 'chime', '辨明時候': () => { sower.named(); skyTo('morning', 2.4); play('bird'); }, '都有時候': () => { sower.face('side'); for (let i = 0; i < 40; i++) later(i * 0.05, () => sparks().emit({ x: sower.p.x + 0.4, y: 1.6, z: 0.1, vx: 0.8 + R() * 1.6, vy: 0.6, g: 3, life: 1.1, size: 0.05, color: '#ecd090', bright: 1, floor: 0.8 })); sprouts.forEach((sprout, index) => later(1 + index * 0.24, () => sprout.show(0.7, index ? null : 'rise'))); }, '重壓在他身上': () => { const load = shoulder(sower, 'sack:1', { scale: 0.8 }); void load; sower.face('glum'); play('thud'); } }, { hold: 1.1, endHold: 1.2 });
  const cliff = await changeScene(() => { land('dusk', 'mizpah', 'hold', { hill: 1.8, grass: 120, flowers: 0, trees: ['olive', 'olive'], stars: 0.5 }); const man = folk(['man', [0.6, 0.8], -0.4, 'clay'])[0], preacher = role('傳道者', [-1, -1.7], { pose: 'side' }), flame = lampOn([2.6, 4], -0.9, {}); man.face('side'); standBy(CENTRE); return { man, preacher, flame }; });
  await tell(7, 8, { '不知道將來': () => { cliff.preacher.named(); const fog = mistBank([4.2, 7.4], -0.6, { wide: fit(3, 5), high: 2.2, k: 0.9 }); cliff.fog = fog; }, '誰能告訴他呢': () => { sigh(cliff.man); }, '將生命留住': () => { slipsAway(cliff.man, { seconds: 3 }); cliff.man.face('up'); }, '掌管死期': () => { skyTo('night', 3, { stars: 1.2 }); cliff.man.face('glum'); play('low'); }, '無人能免': 'drum', '好行邪惡的人': () => { cliff.flame.out(); cliff.preacher.face('pray'); } }, { hold: 1.2, endHold: 2.8 }); await close();
}

async function forgottenInTheCity() {
  // 同一天有兩個人離開。惡人的行列很長，吹著號，走過大街；一直做好事的那一個，靜靜地走出聖地的門，街上沒有人抬頭。傳道者記住了他的樣子
  village({ ...SKY.ash, place: 'salem' }, { start: CENTRE - 14, well: null, mood: 'grief' }); const preacher = role('傳道者', [-0.6, -1.2], { pose: 'side', z: 0.2 }), busy = folk(['man', [2.4, 3.6], -1.9, 'clay'], ['woman', [3.4, 5.4], -2, 'teal']); busy.forEach(person => person.face('up')); await arrive(CENTRE, '走到城裡的大街');
  await tell(9, 10, { '查考日光之下': () => { preacher.named(); }, '管轄那人': () => { play('low'); }, '惡人埋葬': () => { const parade = passAcross([['officer', 'dim'], ['merchant', 'dim'], ['lady', 'dim'], ['man', 'dim'], ['priest', 'dim'], ['soldier', 'dim']], { from: fit(7, 12.5), to: fit(-8, -13.5), z: -0.9, speed: 1.9, shade: true }); parade.slice(0, 2).forEach(person => holding(person, 'shofar', { dx: -0.4, dy: 1.1, scale: 0.44 })); play('horn'); play('drum'); }, '行正直事的': () => { const good = folk(['upright', [-7, -12], -0.5, 'light'])[0]; good.sp = 1.7; heart(good, { power: 0.9 }); bg(walkTo(good, at(8, 13), -0.5)); preacher.good = good; }, '被人忘記': () => { preacher.face('side'); play('breath'); }, '這也是虛空': () => { sigh(preacher); } }, { hold: 1.2, endHold: 1.6 });
  const hill = await changeScene(() => { land('dusk', 'mamre', 'strings', { hill: 1, grass: 420, flowers: 0.3, trees: ['oak', 'olive'], stars: 0.4 }); const wicked = shades([['scoundrel', at(2.2, 3.4), -0.8, 'dim'], ['merchant', at(3.2, 5), -1, 'dim']]), good = role('義人', [0.2, 0], { pose: 'sit' }), preacher2 = role('傳道者', [-1.2, -2], { pose: 'side' }); standBy(CENTRE); return { wicked, good, preacher2 }; });
  await tell(11, 13, { '不立刻施刑': () => { hill.wicked.forEach(person => person.face('up')); }, '滿心作惡': () => { gloomAround(hill.wicked[0], 1.2); play('low'); }, '長久的年日': 'breath', '我準知道': () => { hill.preacher2.named(); play('chime'); }, '面前敬畏的人': () => { hill.good.face('pray'); const light = heaven(hill.good.p.x, { z: -1.6, rest: 0.001, width: 1.4 }); bg(light.to(0.6, 2)); }, '必得福樂': () => { heart(hill.good, { power: 1 }); tune([0, 2, 4, 5, 7]); }, '惡人卻不得': () => { hill.wicked.forEach(person => person.face('glum')); }, '好像影兒': () => { passingShadow({ seconds: 5 }); play('wind'); }, '不敬畏': () => { hill.wicked.forEach((person, index) => later(index * 0.4, () => person.leave(1.6))); } }, { hold: 1.2, endHold: 2.8 }); await close();
}

async function iCommendedGladness() {
  // 世上有些事顛倒過來，好人遇見壞事，壞人遇見好事，想不通。天黑了，村子裡有人生起火，烤了餅，彈起琴，叫他過來坐。他就過去了
  village({ ...SKY.ember, place: 'bethlehem' }, { start: CENTRE - 14, well: null, mood: 'psalm' }).light(0.4); const preacher = role('傳道者', [-0.9, -1.8], { pose: 'glum' }), scale = thing('balance:0', [0.6, 0.6], -1, { scale: fit(0.44, 0.52) }), family = folk(['father', [2, 2.6], -0.7, 'clay'], ['mother', [3.2, 4.8], -0.8, 'rose'], ['boy', [3.9, 6], -0.4, 'sky', 0.72]); await arrive(CENTRE, '走進天黑的村子');
  await tell(14, 14, { '一件虛空的事': () => { preacher.named(); }, '反照惡人所行的': () => { scale.setArt('balance:1'); play('clang'); }, '反照義人所行的': () => { scale.setArt('balance:0'); play('clang'); later(0.6, () => scale.setArt('balance:1')); }, '這也是虛空': () => { sigh(preacher); bg(toBreath([scale])); } }, { endHold: 1 });
  await tell(15, 15, { '我就稱讚快樂': () => { bonfire(at(2.6, 3.7), -0.4, 0.7); play('fire'); family.forEach(person => person.face('side', true)); }, '吃喝快樂': () => { thing('bread', [1.4, 1.8], 0.1, { scale: 0.8, hidden: true }).show(0.6); bg(walkTo(preacher, at(1, 1.4), -0.5).then(() => { preacher.face('sit'); })); play('step'); }, '一生的年日': () => { poses(family, 'sit'); harpNotes(family[0]); tune([0, 2, 4, 7, 5, 4, 9]); }, '享受所得的': () => { rejoice([...family, preacher], { centre: at(2.2, 3) }); } }, { endHold: 4 }); await close();
}

async function noOneCanFindItOut() {
  // 半夜，他還沒有睡。燈一盞，書卷一堆，外面是滿天的星。他數了又數，查了又查；天快亮的時候，他把書卷合起來，抬頭看著天，安靜下來
  palaceRoof({ ...SKY.deepnight, stars: 2.6 }, { mood: 'still', centre: CENTRE, lamps: 6 }); const preacher = role('傳道者', [0.4, 0.4], { pose: 'side' }), light = lampOn([1.4, 1.8], -0.7, {}), pile = [thing('scrollpile:3', [2.8, 4], -0.9, { scale: 0.56 }), thing('scrollpile:2', [4, 6], -1, { scale: 0.56 })]; await arrive(CENTRE, '走上半夜的屋頂');
  await tell(16, 16, { '我專心求智慧': () => { preacher.named(); play('scribble'); }, '晝夜不睡覺': () => { pile[0].setArt('scrollpile:4'); pile[1].setArt('scrollpile:3'); play('pop'); sigh(preacher); } }, { endHold: 1 });
  await tell(17, 17, { '一切的作為': () => { preacher.face('up'); const sky2 = farLights(220); for (let i = 0; i < 70; i++) later(i * 0.05, () => sky2.add(CENTRE + (dice(i) - 0.5) * fit(12, 26), fit(5, 4.4) + dice(i + 80) * fit(6, 3), -8, '#e8f0ff', G.time, 0.13)); preacher.sky = sky2; play('star'); }, '費多少力': () => { play('scribble'); preacher.face('side'); pile[1].setArt('scrollpile:4'); }, '都查不出來': () => { bg(toBreath(pile)); }, '雖想知道': () => { preacher.face('up'); light.out(); }, '也是查不出來': () => { skyTo('dawn', 4, { stars: 0.6 }); bg(tween(4, t => { preacher.sky.u.k.value = 1 - t; })); preacher.face('pray'); twelveHours(8); tune([0, 2, 4, 5]); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [wisdomMakesTheFaceShine, aTimeAndAWay, forgottenInTheCity, iCommendedGladness, noOneCanFindItOut];
