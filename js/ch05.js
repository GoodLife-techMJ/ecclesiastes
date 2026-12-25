// 傳道書第五章：到上帝的殿要謹慎腳步；勞碌的人睡得香甜；手中分毫不能帶去
import { Actor, Beast, bg, fly, glint, later, petals, play } from './kit.js';
import { hoard, sigh, slipsAway, toBreath, twelveHours, vapour } from './undersun.js';
import { CENTRE, at, fit, folk, heart, land, pay, role, thing, words } from './proverbstage.js';
import { afloat, heightOf, poses, shades, sitOn, skyTo, tune, wideWater } from './psalmthings.js';
import { tangledThought } from './psalmstories.js';
import { near } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, roofHouse, village } from './town.js';
import { grainField } from './land.js';
import { harvesters, lieDown } from './handy.js';
import { cheer, rainfall, strike } from './kingdom.js';
import { dozing } from './wild.js';
import { harbour, templeCourt } from './temple.js';
import { persianTerrace } from './persia.js';
import { rejoice } from './sanctuary.js';

async function guardYourSteps() {
  // 清早，聖殿的院子。有人脫了鞋，輕輕走，安靜地聽；有人一邊走一邊說個不停，話多得像一群飛蟲，圍著他轉
  templeCourt({ ...SKY.morning }, { centre: at(1.6, 2.6), mood: 'still', altar: null }); const listener = role('義人', [-0.6, -1.4], { pose: 'side' }), talker = role('愚昧人', [3, 5], { pose: 'up', z: -0.5 }), priest = role('祭司', [1.2, 1.8], { z: -1.4, pose: 'down' }), shoes = thing('sandals', [-1.5, -2.6], 0.3, { scale: 0.62, hidden: true }); await arrive(CENTRE, '走進聖殿的院子');
  await tell(1, 1, { '要謹慎腳步': () => { shoes.show(0.5); play('step'); }, '近前聽': () => { listener.sp = 1; bg(walkTo(listener, at(0.2, 0.2), -0.6).then(() => listener.face('bow'))); words(priest, listener, 'good', { count: 14 }); }, '愚昧人獻祭': () => { talker.named(); talker.face('up'); }, '所做的是惡': 'low' }, { endHold: 1.4 });
  await tell(2, 3, { '不可冒失開口': () => { words(talker, [at(3, 5), 5, -1], 'many', { count: 40 }); }, '心急發言': () => { talker.face('side', true); play('say6'); }, '神在天上': () => { const light = heaven(at(1.6, 2.6), { z: -3.4, rest: 0.001, width: 2 }); bg(light.to(0.32, 2)); play('light'); }, '你在地下': () => { listener.face('pray'); }, '言語要寡少': () => { talker.face('glum'); play('breath'); }, '令人做夢': () => { [0, 1, 2].forEach(index => later(index * 0.3, () => vapour(at(2.4 + index * 0.7, 4 + index), 2.8, -0.4, { count: 6, wide: 0.6, high: 0.3, drift: 0.2, seconds: 1 }))); }, '顯出愚昧': () => { words(talker, [at(4, 7), 4.4, 0], 'many', { count: 40 }); } }, { hold: 1.2, endHold: 2.6 }); await close();
}

async function payWhatYouVow() {
  // 船快翻的時候，他答應獻上一隻羊；上了岸，祭司來到門口，他卻搖搖手說「我說錯了」。桌上的東西一樣一樣暗下去。另一個人，牽著羊來了
  wideWater({ ...SKY.storm, refl: 0.4 }, { mood: 'flood', near: -1.2 }); const boat = thing('ship:whole', [1.4, 2.4], -3.4, { scale: fit(0.34, 0.44) }), sailor = folk(['man', [-0.4, -0.8], 1, 'clay'])[0], storm = rainfall(); storm.fall(0.8, 0.2); afloat(boat, { y: -0.3, rock: 0.14 }); sailor.face('pray'); await arrive(CENTRE, '走到起浪的海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(4, 5, { '許願': () => { words(sailor, [at(0, -0.4), 6, -1], 'good', { count: 24 }); play('thunder'); }, '償還不可遲延': () => { storm.fall(0, 2); skyTo('morning', 3); play('light'); sailor.face('up'); }, '應當償還': () => { sailor.face('down'); }, '不如不許': 'low' }, { hold: 1.2, endHold: 1.2 });
  const door = await changeScene(() => { village({ ...SKY.gold, place: 'bethel' }, { start: CENTRE - 14, well: null, mood: 'hold' }); const man = folk(['man', [1, 1.4], -0.8, 'clay'])[0], priest = role('祭司', [-0.6, -1], { pose: 'side' }), works = [thing('jar', [2.4, 3.6], -0.4, { scale: 0.6 }), thing('basketwide', [3.2, 4.8], -0.5, { scale: 0.6 }), thing('clothroll:0', [4, 6], -0.4, { scale: 0.6 })], honest = role('義人', [-8, -13], { z: 0.2, speed: 2.4 }), lamb = new Beast('sheep', at(-9, -14.4), 0.4, { s: 0.7, sp: 2.4 }); man.face('side', true); lamb.t = 999; standBy(CENTRE); return { man, priest, works, honest, lamb }; });
  await tell(6, 7, { '不可任你的口': () => { door.priest.face('side'); words(door.priest, door.man, 'good', { count: 10 }); }, '說是錯許了': () => { words(door.man, door.priest, 'false', { count: 18 }); cheer([door.man], CENTRE); later(0.6, () => door.man.face('side', true)); }, '因你的聲音發怒': () => { skyTo('storm', 2); play('thunder'); door.man.face('glum'); }, '敗壞你手所做的': () => { bg(toBreath(door.works)); }, '多夢和多言': 'say6', '其中多有虛幻': () => { vapour(door.man.p.x, 2.4, -0.3, { count: 12, wide: 1.2, high: 0.6, drift: 0.3, seconds: 1.4 }); }, '你只要敬畏': () => { skyTo('gold', 2.4); door.lamb.t = 0; bg(door.lamb.go(at(-1.9, -3.2), 0.4)); bg(walkTo(door.honest, at(-1.2, -2.2), 0.2).then(() => { door.honest.named(); door.honest.face('pray'); tune([0, 2, 4, 5]); })); play('step'); } }, { hold: 1, endHold: 4 }); await close();
}

async function oneHigherThanTheHigh() {
  // 衙門的臺階上，一個官比一個官高，最上面還有更高的。窮人站在最下面，仰著頭。轉過身，是一大片田；王也要吃田裡長出來的麥子
  persianTerrace({ ...SKY.noon }, { centre: at(1.6, 2.6), mood: 'hold', place: 'salem', columns: true }); const steps = [[1, 1.4, 0], [2, 3, 0.7], [3, 4.6, 1.4], [4, 6.2, 2.1]].map(([near, far, lift], index) => { const block = thing('slab', [near, far], -1.6, { y: 0.7 + lift - 0.9, scale: fit(0.62, 0.86) }); void block; const officer = shades([[['officer', 'judge', 'merchant', 'lord'][index], at(near, far), -1.3, ['dim', 'ash', 'plum', 'purple'][index]]])[0]; heightOf(officer, 0.75 + lift); officer.face('side', true); return officer; }), poor = role('窮乏人', [-0.6, -0.8], { pose: 'glum', z: -0.4 }); await arrive(CENTRE, '走到衙門的臺階下');
  await tell(8, 8, { '窮人受欺壓': () => { poor.named(); words(steps[0], poor, 'harsh', { count: 14 }); play('thud'); }, '公平的事': () => { pay(poor, steps[0], 3); }, '不要因此詫異': () => { poor.face('up'); }, '高過居高位的': () => { steps.forEach((officer, index) => later(index * 0.4, () => { glint(officer.p.x, officer.p.y + 1.8, -0.8, '#ffe2a0', 8); officer.face('side', index < 3 ? false : true); play('pop'); })); }, '還有更高的': () => { const light = heaven(at(2.4, 3.6), { z: -3, rest: 0.001, width: 2.4 }); bg(light.to(0.7, 2)); play('light'); steps.forEach(officer => officer.face('bow')); poor.face('pray'); } }, { endHold: 2.4 });
  const field = await changeScene(() => { grainField({ ...SKY.harvest }, { start: CENTRE - 14, mood: 'land' }); const reaping = harvesters(fit(2, 4), at(1.6, 2), { z: -1.6 }), king = role('國王', [-0.6, -1.2], { pose: 'side' }), bread = thing('bread', [0.4, 0.4], 0.1, { y: 1.5, scale: 0.7, hidden: true }); standBy(CENTRE); return { reaping, king, bread }; });
  await tell(9, 9, { '歸眾人': () => { tune([0, 2, 4, 5]); }, '就是君王': () => { field.king.named(); }, '田地的供應': () => { field.bread.show(0.7, 'chime'); field.king.face('bow'); } }, { endHold: 3.2 }); await close();
}

async function sweetSleep() {
  // 同一個晚上，兩間房。這一間，做了一天工的人倒頭就睡，睡得好香；那一間，滿屋金子的人坐在床上，數羊數到天亮
  home({ hemiI: 0.72, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'pipe', door: 22, lamps: [at(3, 5)] }); const rich = role('富足人', [2, 3.2], { pose: 'side', z: -0.6 }), heap = hoard([3.4, 5.2], -1, { stage: 1, scale: 0.5 }), eaters = folk(['merchant', [0.6, 0.8], -0.7, 'plum'], ['man', [-0.4, -0.6], -0.9, 'moss'], ['lady', [-1.4, -2], -0.7, 'rose']); eaters.forEach(person => { person.a.mesh.visible = false; }); await arrive(CENTRE, '走進有錢人的家');
  await tell(10, 11, { '不因得銀子知足': () => { rich.named(); heap.to(3); rich.face('side'); }, '利益知足': () => { heap.to(5); }, '這也是虛空': () => sigh(rich), '貨物增添': 'pop', '吃的人也增添': () => { eaters.forEach((person, index) => later(index * 0.4, () => { person.a.mesh.visible = true; bg(person.a.birth(0.5)); play('step'); })); later(1, () => heap.to(3)); }, '甚麼益處呢': () => { rich.face('glum'); }, '眼看而已': () => { rich.face('up'); heap.to(1); } }, { hold: 1.1, endHold: 1.2 });
  const night = await changeScene(() => { home({ hemiI: 0.58, keyI: 0.5 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 22, lamps: [at(3.2, 5.2)] }); const mat = thing('sleepmat', [-0.6, -1.2], -0.8, { scale: 0.8 }), tired = folk(['diligent', [-0.6, -1.2], -0.5, 'clay'])[0], bed = new Actor('cot', at(3, 5), -1.4, { scale: 0.8 }), wealthy = role('富足人', [3, 5], { z: -1.2 }), gold = [thing('goldheap:3', [1.8, 3], -1.6, { scale: 0.4 }), thing('goldheap:4', [4.2, 7], -1.6, { scale: 0.42 })]; void mat; void gold; lieDown(tired); sitOn(wealthy, bed); standBy(CENTRE); return { tired, wealthy }; });
  await tell(12, 12, { '不拘吃多吃少': () => { thing('handbowl:1', [0.5, 0.2], -0.2, { scale: 0.5, hidden: true }).show(0.4); }, '睡得香甜': () => { dozing(night.tired, { offset: -0.4 }); tune([0, 2, 4, 2, 0], 0.4); }, '不容他睡覺': () => { night.wealthy.face('sit'); const knot = tangledThought(at(3, 5), fit(4.8, 4.4), { size: fit(1, 1.2) }); void knot; for (let i = 0; i < 4; i++) later(i * 0.6, () => sigh(night.wealthy, 10)); play('low'); } }, { hold: 1, endHold: 3.6 }); await close();
}

async function nothingInHisHand() {
  // 他把財寶全裝上船，一場風浪，甚麼都沒有了。他想起自己剛生下來的時候，兩隻手是空的；走的時候，兩隻手也是空的
  harbour({ ...SKY.storm }, { mood: 'flood', ship: at(3, 5), near: -0.6 }); const owner = role('富足人', [-0.4, -0.8], { pose: 'side', z: 1.2 }), cargo = [thing('goldchest', [1, 1.2], 1.4, { scale: 0.6 }), thing('goldheap:3', [1.9, 2.4], 1.3, { scale: 0.4 }), thing('sack:1', [2.7, 3.4], 1.4, { scale: 0.6 })], rain2 = rainfall(); await arrive(CENTRE, '走到起風的海港', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(13, 14, { '一宗大禍患': () => { owner.named(); rain2.fall(0.8, 1); play('thunder'); }, '積存資財': () => { cargo.forEach((item, index) => later(index * 0.2, () => glint(item.p.x, 1.6, 1.6, '#ffd868', 8))); }, '反害自己': () => { strike(at(3, 5), 0.2); }, '資財就消滅': () => { play('bigsplash'); cargo.forEach((item, index) => later(index * 0.3, () => { bg(fly(item, () => [item.p.x + fit(1, 2), -1.4, -1.6], 1.2, 1.4)); play('splash'); })); }, '一無所有': () => { owner.face('glum'); const boy = folk(['boy', [-1.5, -2.2], 1, 'sky', 0.72])[0]; void boy; } }, { hold: 1.2, endHold: 1.2 });
  const road2 = await changeScene(() => { land('dusk', 'hunt', 'still', { hill: 1.2, grass: 200, flowers: 0, trees: ['olive', 'olive'], stars: 0.6 }); const cradle = thing('basketwide', [-0.8, -1.4], -0.4, { scale: 0.62 }), baby = thing('baby:wool', [-0.8, -1.4], -0.34, { y: 1.12, scale: 0.8 }), man = folk(['wealthy', [1.4, 2], -0.5, 'light'])[0], haul = [thing('goldchest', [2.6, 4], -0.5, { scale: 0.5, hidden: true }), thing('clothroll:1', [3.5, 5.4], -0.4, { scale: 0.6, hidden: true })]; void cradle; void baby; standBy(CENTRE); return { man, haul, baby }; });
  await tell(15, 17, { '赤身而來': () => { glint(road2.baby.p.x, 1.5, 0, '#ffe2a0', 14); play('chime'); }, '赤身而去': () => { road2.man.face('up'); }, '他所勞碌得來的': () => { road2.haul.forEach((item, index) => later(index * 0.3, () => item.show(0.5))); }, '分毫不能帶去': () => { bg(toBreath(road2.haul)); road2.man.face('down'); }, '他為風勞碌': () => { slipsAway(road2.man); }, '在黑暗中吃喝': () => { skyTo('night', 2.6, { stars: 0.8 }); road2.man.face('sit'); play('low'); }, '病患嘔氣': () => { sigh(road2.man); road2.man.face('glum'); } }, { hold: 1.2, endHold: 2.6 }); await close();
}

async function theGiftOfGod() {
  // 收工了，太陽還有一點暖。一家人在自己的院子裡吃飯，說起今天的事，笑得停不下來；誰也沒有在數日子
  land('gold', 'orchard', 'psalm', { hill: 0.6, grass: 520, flowers: 0.8, trees: ['fig', 'olive'] }); roofHouse(at(3.4, 6.2), { scale: fit(0.7, 0.9) }); const family = folk(['father', [0, -0.4], -0.7, 'clay'], ['mother', [2.2, 3.2], -0.7, 'rose'], ['boy', [0.7, 0.7], 0.2, 'sky', 0.72], ['girl', [1.6, 2.1], 0.2, 'sun', 0.7], ['elder', [1.1, 1.4], -1.3, 'wool']), cloth = thing('meal', [1.1, 1.4], -0.4, { scale: fit(0.7, 0.9) }), preacher = role('傳道者', [-1.4, -2.4], { pose: 'side' }); void cloth; poses(family, 'sit'); await arrive(CENTRE, '走到院子裡的晚飯旁邊');
  await tell(18, 18, { '為善為美的': () => { preacher.named(); }, '一生的日子吃喝': () => { family.forEach(person => person.face('down')); rejoice(family, { centre: at(1.1, 1.4) }); }, '得來的好處': () => { thing('grapes', [2.9, 4.4], 0.1, { scale: 0.7, hidden: true }).show(0.6); }, '他的分': 'heart' }, { endHold: 1.2 });
  await tell(19, 20, { '取自己的分': () => { family.forEach(person => heart(person, { size: 0.18, power: 0.7 })); }, '神的恩賜': () => { const light = heaven(at(1.1, 1.4), { z: -2, rest: 0.001, width: 2 }); bg(light.to(0.6, 2)); play('light'); }, '不多思念': () => { petals(40, CENTRE, 16); }, '使他喜樂': () => { bg(walkTo(preacher, at(-0.8, -1.4), 0).then(() => preacher.face('sit'))); twelveHours(5); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 6 }); await close(1.8);
}

export const SCENES = [guardYourSteps, payWhatYouVow, oneHigherThanTheHigh, sweetSleep, nothingInHisHand, theGiftOfGod];
