// 傳道書第九章：都在上帝手中；你只管去歡歡喜喜吃你的飯；智慧勝過勇力
import { G, P2, R, bg, glint, later, onUpdate, petals, play, tween } from './kit.js';
import { mistBank, passAcross, sigh, toBreath, twelveHours } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { fishPass, glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { roofHouse } from './town.js';
import { cheer, strike } from './kingdom.js';
import { riverside } from './citadel.js';
import { dance } from './choir.js';
import { farLights, lightAt } from './battle.js';
import { rejoice } from './sanctuary.js';

async function allInHisHand() {
  // 好人、壞人、獻祭的、不獻祭的，一個接一個，走進同一座霧濛濛的山谷。他站在路邊看了很久，才看見山谷的上面，有一道光一直罩著
  land('mist', 'rimmon', 'still', { hill: 1.8, grass: 100, flowers: 0, trees: ['olive', 'olive'] }); const preacher = role('傳道者', [-0.8, -1.4], { pose: 'side', z: 0.3 }), fog = mistBank([4, 6.8], -0.8, { wide: fit(3.4, 7), high: 2.4, k: 0.9, drift: -0.1 }); await arrive(CENTRE, '走到山谷的路口');
  await tell(1, 1, { '放在心上': () => { preacher.named(); heart(preacher, { power: 0.6 }); }, '義人和智慧人': () => { passAcross([['upright', 'azure'], ['sage', 'wool']], { from: fit(-7, -12), to: fit(5, 8.6), speed: 1.6 }); play('step'); }, '並他們的作為': () => { const light = heaven(at(2.4, 4), { z: -4, rest: 0.001, width: 1.6 }); bg(light.to(0.34, 3)); play('light'); preacher.face('up'); }, '人不能知道': 'breath' }, { endHold: 1.2 });
  await tell(2, 3, { '義人和惡人': () => { passAcross([['upright', 'azure'], ['scoundrel', 'dim'], ['priest', 'linen'], ['man', 'clay'], ['fool', 'saffron'], ['merchant', 'plum'], ['widow', 'sack']], { from: fit(-7, -12), to: fit(5, 8.6), gap: 1.5, speed: 1.7 }); play('step'); }, '獻祭的與不獻祭': 'chime', '怕起誓的': 'low', '都是一樣，並且': 'low', '充滿了惡': () => { skyTo('storm', 3); play('thunder'); }, '心裡狂妄': 'wind', '死人那裡去了': () => { fog.to(1, 1.5); preacher.face('bow'); play('low'); } }, { hold: 1.1, endHold: 3 }); await close();
}

async function aLivingDog() {
  // 沙漠裡，一座威風的石頭獅子倒在沙裡，風把它的臉磨平了。一隻瘦瘦的狗搖著尾巴走過來，喝了一點水，抬頭看太陽出來
  land('dawn', 'shur', 'pipe', { hill: 0.8, grass: 40, flowers: 0, trees: ['acacia', 'acacia'], stars: 0.5 }); const statue = thing('stonelion', [3.2, 5], -1.8, { scale: fit(0.72, 0.9) }), dog = thing('hound:0', [-2.4, -4.4], 0, { scale: fit(0.56, 0.66) }), water = thing('wellmouth', [0.8, 1.6], -0.5, { scale: 0.5 }), run = { k: 0 }; void statue; void water; onUpdate(dt => { if (run.k && dog.p.x < at(-0.4, 0.4)) dog.p.x += dt * 1.6; dog.setArt('hound:' + (run.k && dog.p.x < at(-0.4, 0.4) ? Math.floor(G.time * 6) % 2 : 0)); }); await arrive(CENTRE, '走進有石獅子的沙漠');
  await tell(4, 4, { '一切活人相連的': () => { run.k = 1; play('step'); }, '還有指望': () => { sunrise(6); play('bird'); }, '死了的獅子更強': () => { stirDust(at(3, 4.8), 30, 3); play('wind'); glint(dog.p.x, 1.6, 0, '#ffe2a0', 20); } }, { endHold: 2 });
  await tell(5, 6, { '知道必死': 'low', '毫無所知': () => { chaffWind(CENTRE, { seconds: 4, rate: 40 }); }, '無人記念': 'breath', '他們的愛': () => { const lights2 = ['rose', 'blue', 'green'].map((colour, index) => orbOfLight(at(1.6 + index * 0.9, 2.6 + index * 1.5), fit(5, 4.4), -1.4, { colour, size: 0.4 })); lights2.forEach((orb, index) => later(index * 0.7, () => orb.show(0.4))); dog.lights = lights2; }, '早都消滅了': () => { dog.lights.forEach((orb, index) => later(index * 0.3, () => orb.fade(1))); play('breath'); }, '永不再有分': () => { skyTo('gold', 3); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function goEatYourBreadWithJoy() {
  // 他推了旅人一把：去吧！院子裡飯菜都擺好了，衣服洗得雪白，頭上抹了油，妻子笑著遞過來一個杯子；吃完，大家捲起袖子，把手上的活做完
  land('gold', 'orchard', 'psalm', { hill: 0.6, grass: 600, flowers: 1.1, trees: ['fig', 'olive'] }); roofHouse(at(3.2, 6), { scale: fit(0.7, 0.9) }); const preacher = role('傳道者', [-1.4, -2.4], { pose: 'side' }), husband = folk(['husband', [0.6, 0.6], -0.6, 'dim'])[0], wife = folk(['wife', [1.7, 2.1], -0.6, 'dim'])[0], table = thing('meal', [1.1, 1.4], -0.2, { scale: fit(0.6, 0.8), hidden: true }); wife.face('side', true); husband.face('side'); await arrive(CENTRE, '走進開飯的院子');
  await tell(7, 8, { '你只管去': () => { preacher.named(); words(preacher, husband, 'good', { count: 20 }); }, '吃你的飯': () => { table.show(0.7); }, '心中快樂': () => { tune([0, 2, 4, 7, 5, 9]); petals(30, CENTRE, 14); }, '悅納你的作為': () => { const light = heaven(at(1.1, 1.4), { z: -1.8, rest: 0.001, width: 1.8 }); bg(light.to(0.5, 2)); play('light'); }, '時常潔白': () => { [husband, wife].forEach(person => { person.garb = 'light'; person.look('down', false); glint(person.p.x, 1.6, 0, '#ffffff', 24); }); play('chime'); }, '缺少膏油': () => { for (let i = 0; i < 24; i++) later(i * 0.05, () => [husband, wife].forEach(person => sparks().emit({ x: person.p.x + (R() - 0.5) * 0.4, y: 2.8, z: -0.2, vy: -0.8, life: 0.9, size: 0.06, color: '#ffd860', bright: 1.6 }))); } }, { hold: 1.2 });
  await tell(9, 10, { '虛空的年日': 'breath', '所愛的妻': () => { bg(walkTo(husband, at(1, 1.3), -0.5)); [husband, wife].forEach(person => heart(person, { colour: 'rose', power: 0.9 }).beat()); }, '快活度日': () => { dance([husband, wife], 0.3); rejoice([husband, wife], { centre: at(1.3, 1.6) }); }, '盡力去做': () => { [husband, wife].forEach(person => { person.joy = 0; }); husband.face('smith'); wife.face('dig'); play('clang'); later(0.6, () => play('clang')); }, '所必去的陰間': () => { skyTo('dusk', 3, { stars: 0.4 }); play('low'); }, '也沒有智慧': () => { preacher.face('pray'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function theRaceIsNotToTheSwift() {
  // 賽跑開始了，跑最快的那一個絆了一跤，走最慢的先到。河裡的魚游得好好的，網忽然圍上來；鳥剛停下來，網就落下了
  land('morning', 'gerar', 'pipe', { hill: 0.2, grass: 300, flowers: 0.2, trees: ['olive', 'fig'] }); const runners = folk(['youth', [-1.4, -3], -0.3, 'crimson'], ['man', [-2, -4], -0.8, 'azure'], ['elder', [-2.6, -5], -1.3, 'wool']), post = thing('banner:1', [4.2, 7], -1, { scale: 0.7 }), preacher = role('傳道者', [1.4, 1.6], { pose: 'down', z: -2.2 }); void post; runners.forEach(person => person.face('side')); await arrive(CENTRE, '走到賽跑的起點');
  await tell(11, 11, { '我又轉念': () => { preacher.named(); play('horn'); }, '快跑的未必能贏': () => { runners[0].sp = 4.6; bg(walkTo(runners[0], at(2, 3.4), -0.3).then(() => { runners[0].face('bow'); runners[0].a.mesh.rotation.z = -0.6; play('thud'); stirDust(runners[0].p.x, 20, 1); })); runners[1].sp = 2.6; bg(walkTo(runners[1], at(2.8, 4.4), -0.8)); runners[2].sp = 1.5; bg(walkTo(runners[2], at(4, 6.6), -1.2).then(() => { cheer([runners[2]], CENTRE); })); }, '力戰的未必': 'clang', '未必得糧食': 'low', '未必得喜悅': 'breath', '當時的機會': () => { const wheel = thing('wheel', [0.4, 0.4], -0.6, { y: fit(4.4, 4), scale: 0.8, hidden: true }); wheel.show(0.6); bg(tween(4, t => { wheel.mesh.rotation.z = -t * 9; })); play('creak'); } }, { endHold: 2.4 });
  const river = await changeScene(() => { riverside({ ...SKY.mist, place: 'jordanbank', refl: 0.6 }, { mood: 'still', wide: 8, near: 1.5, place: 'jordanbank', reeds: 8, grass: 380 }); fishPass(at(-5, -9), at(3, 5), { low: 0.1, z: -2.2, seconds: 7 }); const net = thing('fishnet', [2.4, 3.8], -1.8, { y: 4.4, scale: fit(0.8, 1), hidden: true }), man = folk(['man', [-0.6, -1.2], 0.2, 'clay'])[0], birdNet = thing('huntnet', [3.6, 6], 0.2, { y: 3.4, scale: 0.5, hidden: true }), bird = thing('sparrow', [3.6, 6], 0.3, { scale: 0.5 }); man.face('side'); standBy(CENTRE, { lane: 1.9, up: [4, 3.3], pitch: 12 }); return { net, man, birdNet, bird }; });
  await tell(12, 12, { '自己的定期': 'breath', '惡網圈住': () => { river.net.show(0.3, 'wind'); later(0.3, () => { river.net.to(river.net.p.x, 0.3, 0.6); later(0.6, () => play('bigsplash')); }); }, '網羅捉住': () => { river.birdNet.show(0.2, 'wind'); river.birdNet.to(river.birdNet.p.x, 0.9, 0.5); play('bird'); }, '忽然臨到': () => { skyTo('storm', 1); strike(at(0, 0), 0.2); }, '也是如此': () => { river.man.face('bow'); play('low'); later(1.6, () => { river.birdNet.hide(0.8); river.bird.hide(0.3); glide('sparrow', [at(3.6, 6), 1.6, 0.3], [at(8, 13), 8, -3], { seconds: 3, scale: 0.46 }); skyTo('morning', 3); }); } }, { hold: 1.2, endHold: 4.4 }); await close();
}

async function thePoorWiseMan() {
  // 小小的城，人很少；大君王的營壘一座一座圍上來。一個穿舊衣服的人走上城牆，說了幾句話，圍城的就退了。隔天，城裡歡歡喜喜，沒有人記得是誰
  land('dusk', 'gilead', 'war', { hill: 0.9, grass: 200, flowers: 0, trees: ['acacia', 'acacia'], stars: 0.5 }); const city = thing('littlecity:dim', [0.8, 1], -4, { scale: fit(0.6, 0.86) }), towers = [thing('siegetower', [3.8, 7.4], -2.4, { scale: fit(0.5, 0.66), hidden: true }), thing('siegetower', [-2.2, -5.6], -2.6, { scale: fit(0.5, 0.66), hidden: true })], king = shades([['kingB', at(4.2, 8), -0.8, 'dim', 1.3]], { hidden: true })[0], army = shades((P2() ? [2.6, 3.4] : [4, 5.2, 6.4]).map((dx, index) => ['soldier', CENTRE + dx, -1.2 - index % 2 * 0.4, 'dim']), { hidden: true }), fires = farLights(80), wise = role('貧窮的智慧人', [0.8, 1], { z: -2.2, pose: 'down' }); wise.a.mesh.visible = false; towers[1].u.uFlip.value = 0; await arrive(CENTRE, '走到一座小城外面');
  await tell(13, 14, { '廣大': 'chime', '一小城': () => { city.setArt('littlecity:lit'); }, '人數稀少': 'low', '大君王來攻擊': () => { king.appear(1); king.face('side', true); army.forEach((person, index) => later(index * 0.2, () => { person.appear(0.8); person.face('side', true); })); play('horn'); play('drum'); }, '修築營壘': () => { towers.forEach((tower, index) => later(index * 0.6, () => tower.show(1, 'rumble'))); }, '將城圍困': () => { for (let i = 0; i < 24; i++) lightAt(fires, at(-6 + i * 0.52, -12 + i * 1.04), -5 - i % 3, { delay: i * 0.06, size: 1.2 }); city.setArt('littlecity:dim'); play('fire'); } }, { hold: 1, endHold: 1.2 });
  await tell(15, 16, { '貧窮的智慧人': () => { wise.a.mesh.visible = true; bg(wise.a.birth(0.8)); wise.named(3); }, '用智慧救了那城': () => { words(wise, king, 'good', { count: 40 }); heart(wise, { power: 1.1 }).beat(); later(1.4, () => { [king, ...army].forEach((person, index) => bg(walkTo(person, at(9, 15) + index * 0.6, person.p.z))); towers.forEach(tower => tower.hide(1.4)); bg(tween(2, t => { fires.u.k.value = 1 - t; })); city.setArt('littlecity:lit'); play('horn'); skyTo('gold', 3); }); }, '記念那窮人': () => { const crowd = passAcross([['man', 'ochre'], ['woman', 'rose'], ['youth', 'moss'], ['girl', 'sun', 0.72], ['merchant', 'plum']], { from: fit(-7, -12), to: fit(7, 12), z: -1, speed: 2.4 }); void crowd; play('cymbal'); wise.face('glum'); }, '勝過勇力': () => { play('chime'); wise.face('down'); }, '被人藐視': 'low', '無人聽從': () => { sigh(wise); } }, { hold: 1.4, endHold: 1.4 });
  await tell(17, 18, { '在安靜之中': () => { skyTo('dusk', 3, { stars: 0.8 }); tune([0, 2, 4], 0.5, 0.6); const child = folk(['boy', [2, 2.4], -1.6, 'sky', 0.74])[0]; bg(child.a.birth(0.8)); child.face('side', true); wise.face('side'); words(wise, child, 'kind', { count: 18 }); }, '愚昧人的喊聲': 'say6', '打仗的兵器': () => { const blade = thing('sword', [3.6, 5.4], -0.6, { scale: 0.7, hidden: true }); blade.show(0.5, 'clang'); later(1, () => bg(toBreath([blade]))); }, '敗壞許多善事': () => { play('crack'); twelveHours(9); } }, { hold: 1.2, endHold: 6 }); await close(1.8);
}

export const SCENES = [allInHisHand, aLivingDog, goEatYourBreadWithJoy, theRaceIsNotToTheSwift, thePoorWiseMan];
