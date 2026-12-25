// 傳道書第一章：虛空的虛空；日頭出來，日頭落下；日光之下並無新事
import { bg, glint, later, play } from './kit.js';
import { passAcross, riverToSea, roundAndRound, seasonTree, sigh, slipsAway, sunAcross, toBreath, twelveHours, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, role, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { skyTo, tune, wideWater } from './psalmthings.js';
import { fishPass } from './psalmseasons.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { farTown, home } from './town.js';
import { shoulder } from './handy.js';
import { cheer, rainfall } from './kingdom.js';
import { cedarPorch } from './citadel.js';

async function wordsOfThePreacher() {
  // 天剛亮，傳道者坐在耶路撒冷對面的山坡上。他拿出王冠、金子、書卷，一樣一樣擺好；嘆一口氣，全都化成霧氣飄走了
  land('dawn', 'salem', 'still', { hill: 0.9, grass: 460, flowers: 0.5, trees: ['olive', 'olive'], stars: 0.4 }); farTown(at(2.6, 5.6), -11, { scale: fit(0.5, 0.62) }); const preacher = role('傳道者', [0.2, 0.2], { pose: 'sit' }), crown = thing('goldcrown', [1.5, 1.9], -0.3, { scale: 0.62, hidden: true }), gold = thing('goldheap:2', [2.6, 3.6], -0.6, { scale: 0.5, hidden: true }), scrolls = thing('scrollpile:1', [3.8, 5.4], -0.7, { scale: 0.5, hidden: true }); await arrive(CENTRE, '走到山坡上的老人旁邊');
  await tell(1, 1, { '耶路撒冷作王': () => { crown.show(0.7); }, '大衛的兒子': () => { gold.show(0.7); }, '傳道者的言語': () => { preacher.named(3.4); scrolls.show(0.7); preacher.face('down'); } }, { endHold: 1 });
  await tell(2, 3, { '傳道者說': 'harp', '虛空的虛空': () => { sigh(preacher); }, '凡事都是虛空': () => { preacher.face('up'); bg(toBreath([crown, gold, scrolls])); }, '一切的勞碌': () => { passAcross([['man', 'clay'], ['woman', 'rose'], ['youth', 'moss'], ['father', 'ochre']], { from: fit(7, 12.5), to: fit(-8, -13.5), z: -2 }).forEach((person, index) => shoulder(person, ['sack:1', 'basketwide', 'bundle', 'sheaf'][index])); play('step'); }, '在日光之下': () => { sunrise(5); }, '有甚麼益處呢': () => { preacher.face('glum'); play('low'); } }, { hold: 1.3, endHold: 3.4 }); await close();
}

async function aGenerationGoes() {
  // 山坡上一棵樹。爺爺走過去，父親走過去，孩子走過去；花開了又落，人換了一批又一批，山和地還在那裡
  land('morning', 'machpelah', 'rest', { hill: 1.2, grass: 520, flowers: 0.6, trees: ['oak', 'oak'] }); const tree = seasonTree(at(1.6, 2.6), -2.8, { stage: 0 }); await arrive(CENTRE, '走到山坡上的樹下');
  await tell(4, 4, { '一代過去': () => { passAcross([['elder', 'wool'], ['crone', 'plum'], ['father', 'ochre'], ['mother', 'teal'], ['boy', 'sky', 0.72]], { speed: 2.6 }); play('step'); later(1.8, () => tree.turn(1)); }, '一代又來': () => { passAcross([['father', 'clay'], ['wife', 'rose'], ['girl', 'sun', 0.72], ['boy', 'moss', 0.66], ['youth', 'saffron']], { speed: 2.6 }); later(1.6, () => tree.turn(2)); }, '地卻永遠長存': () => { tree.turn(3); later(2.2, () => { tree.turn(0); skyTo('gold', 2); glint(CENTRE, 1.4, -1, '#ffe2a0', 40); tune([0, 2, 4, 7]); }); } }, { hold: 2, endHold: 5.4 }); await close();
}

async function sunWindAndRivers() {
  // 太陽從這邊出來，走過天空，從那邊落下；風繞了一圈又一圈；江河流進大海，雲又把水帶回山上，變成雨
  land('morning', 'steppe', 'land', { hill: 0.7, grass: 420, flowers: 0.3, trees: ['acacia', 'acacia'] }); const preacher = role('傳道者', [0.8, 1.2], { pose: 'side' }); await arrive(CENTRE, '走到看得見天的高地', { up: [4.6, 3.8] });
  await tell(5, 6, { '日頭出來': () => { bg(sunAcross(5.4)); play('light'); preacher.named(); }, '日頭落下': () => { skyTo('dusk', 1.8); }, '急歸所出之地': () => { skyTo('night', 1.6, { stars: 1.4 }); later(2.2, () => { skyTo('morning', 1.8); sunrise(2.6); play('bird'); }); }, '風往南颳': () => { roundAndRound(at(0.4, 0.6), { turns: 3, seconds: 9 }); preacher.face('side'); }, '又向北轉': () => { preacher.face('side', true); }, '不住地旋轉': () => { roundAndRound(at(0.4, 0.6), { turns: 3, seconds: 7 }); chaffWind(CENTRE, { seconds: 3, rate: 30 }); }, '轉行原道': 'wind' }, { hold: 2.2, endHold: 1.6 });
  const shore = await changeScene(() => { wideWater({ ...SKY.morning }, { mood: 'sea', near: -1.2 }); riverToSea([2.6, 5], -2.4); const old = role('傳道者', [-1.2, -1.8], { z: 1.2, pose: 'side' }), clouds = [0, 1, 2].map(index => thing('cloud:' + (1 + index), [6 + index * 2, 9 + index * 3], -5, { y: fit(7, 5.6), scale: fit(0.5, 0.66) })), rain = rainfall(); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { old, clouds, rain }; });
  await tell(7, 7, { '往海裡流': () => { play('splash'); fishPass(at(-6, -10), at(6, 11), { low: 0.2, z: -3.4 }); for (let i = 0; i < 6; i++) later(i * 0.4, () => glint(at(-3 + i * 1.3, -7 + i * 2.8), 0.5, -2.6, '#c8f0ff', 10)); }, '海卻不滿': () => { play('bigsplash'); vapour(at(2, 3), 0.6, -4, { count: 60, wide: fit(6, 12), high: 1.4, drift: -0.5, seconds: 2 }); }, '從何處流': () => { shore.clouds.forEach((cloud, index) => cloud.to(at(0.6 + index * 1.8, 2 + index * 3), fit(7.4, 6), 4)); play('wind'); }, '仍歸還何處': () => { shore.clouds.forEach(cloud => cloud.mat.color.set('#a8b0c4')); shore.rain.fall(0.5, 1.4); play('rain'); } }, { endHold: 4 }); await close();
}

async function nothingNew() {
  // 一座很老很老的城。年輕人舉起一個罐子說「這是新的」；傳道者往土裡挖，挖出一模一樣的一個，再往下，又是一個
  land('gold', 'oldcity', 'pipe', { hill: 0.4, grass: 160, flowers: 0, trees: ['rock:1', 'acacia', 'rock:2', 'acacia'] }); const wonders = [['goldapples', [0.2, -0.4], 0.5], ['clothroll:1', [1.4, 1.4], 0.7], ['lyre', [2.6, 3.2], 0.6], ['peacock', [3.9, 5.2], 0.6]].map(([art, spot, scale]) => thing(art, spot, -0.6, { scale, hidden: true })), preacher = role('傳道者', [-1.2, -2], { pose: 'side' }); await arrive(CENTRE, '走進很老很老的城');
  await tell(8, 8, { '令人厭煩': () => { preacher.named(); wonders.forEach((wonder, index) => later(index * 0.5, () => wonder.show(0.5))); }, '說盡': 'say6', '看不飽': () => { wonders.forEach((wonder, index) => later(index * 0.2, () => glint(wonder.p.x, 1.8, 0, '#ffe2a0', 10))); play('star'); }, '聽不足': () => tune([0, 4, 2, 5, 7, 4, 9]) }, { endHold: 1.2 });
  const dig = await changeScene(() => { land('gold', 'oldcity', 'pipe', { hill: 0.4, grass: 120, flowers: 0, trees: ['rock:2', 'acacia', 'olive', 'rock:1'] }); const youth = folk(['youth', [2.8, 4.2], -0.6, 'saffron'])[0], old = role('傳道者', [0.4, 0.6], { pose: 'dig' }), fresh = thing('jar', [2.1, 3.4], -0.5, { y: 1.6, scale: 0.56, hidden: true }), buried = [0, 1, 2].map(index => thing('jar', [-0.8 + index * 0.9, -1.4 + index * 1.2], 0.2, { scale: 0.56 - index * 0.03, hidden: true })), pit = thing('pit', [0.6, 0.9], 0, { scale: 0.7 }), figure = thing('monument', [4.2, 7], -2.4, { scale: fit(0.5, 0.66) }); buried.forEach((jar, index) => jar.mat.color.set(['#e8d4b4', '#c8ac8c', '#a08c78'][index])); youth.face('side', true); void pit; standBy(CENTRE); return { youth, old, fresh, buried, figure }; });
  await tell(9, 11, { '後必再有': () => { play('dig'); stirDust(dig.old.p.x, 16, 1); }, '後必再行': () => { dig.buried[0].show(0.6); }, '並無新事': 'low', '說這是新的': () => { dig.fresh.show(0.5); words(dig.youth, dig.old, 'many'); cheer([dig.youth], CENTRE); }, '早已有了': () => { dig.buried[1].show(0.5); later(0.8, () => dig.buried[2].show(0.5)); dig.youth.face('side', true); }, '已過的世代': () => { passAcross([['elder', 'dim'], ['crone', 'dim'], ['man', 'ash']], { from: fit(-7, -12.5), to: fit(7, 12), z: -2.4, shade: true }); }, '將來的世代': () => { bg(toBreath([dig.figure])); }, '也不記念': () => { dig.old.face('glum'); play('low'); } }, { hold: 1.2, endHold: 2.8 }); await close();
}

async function chasingTheWind() {
  // 從前他作王的時候，站在宮殿的廊下，伸手去抓風；風從指縫中間溜走了。夜裡他讀書，書卷越堆越高，嘆氣也越來越深
  cedarPorch({ ...SKY.morning }, { centre: CENTRE, mood: 'city', throne: at(3.4, 5.6) }); const king = role('作王的傳道者', [0.8, 1], { pose: 'up' }), court = folk(['scribe', [2.4, 3.2], -1, 'sky'], ['judge', [-1.2, -2.2], -1.2, 'wool']); court[0].face('side', true); court[1].face('side'); await arrive(CENTRE, '走進王宮的廊下');
  await tell(12, 14, { '以色列的王': () => { king.named(3); play('horn'); }, '尋求': () => { words(court[0], king, 'good', { count: 12 }); }, '極重的勞苦': () => { king.face('glum'); play('low'); }, '所做的一切事': () => { king.face('up'); }, '都是虛空': () => sigh(king), '都是捕風': () => { cheer([king], CENTRE); slipsAway(king); } }, { hold: 1.2, endHold: 1.6 });
  const night = await changeScene(() => { home({ hemiI: 0.7, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'strings', door: 22, lamps: [] }); const light = lampOn([-0.6, -1], -1, {}), desk = thing('writingtable', [1, 1.2], -0.8, { scale: 0.8 }), reader = role('作王的傳道者', [0.2, 0.1], { z: -0.5, pose: 'side' }), pile = [thing('scrollpile:1', [2.7, 4], -1.2, { scale: 0.62 }), thing('scrollpile:1', [4.2, 6.4], -1.5, { scale: 0.62, hidden: true })], bent = thing('staff', [1.8, 2.6], -0.2, { scale: 0.8, hidden: true }); void desk; standBy(CENTRE); return { light, reader, pile, bent }; });
  await tell(15, 18, { '彎曲的': () => { night.bent.show(0.5); later(0.7, () => night.bent.tip(0.5, 0.4)); }, '不能變直': () => { bg(night.bent.tip(0, 0.6).then(() => { night.bent.tip(0.6, 0.3); play('creak'); })); }, '不能足數': 'pop', '大智慧': () => { bg(toBreath([night.bent])); night.pile[0].setArt('scrollpile:2'); play('pop'); }, '智慧和知識': () => { night.pile[0].setArt('scrollpile:3'); play('pop'); heart(night.reader, { power: 0.6 }); }, '狂妄': () => { night.pile[1].show(0.5); }, '這也是捕風': () => { slipsAway(night.reader); night.reader.face('up'); }, '就多有愁煩': () => { night.pile[0].setArt('scrollpile:4'); night.pile[1].setArt('scrollpile:3'); play('pop'); night.reader.face('glum'); }, '就加增憂傷': () => { sigh(night.reader); twelveHours(1); } }, { hold: 1.2, endHold: 6 }); await close(1.8);
}

export const SCENES = [wordsOfThePreacher, aGenerationGoes, sunWindAndRivers, nothingNew, chasingTheWind];
