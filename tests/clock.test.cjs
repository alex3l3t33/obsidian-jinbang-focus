const assert = require("node:assert/strict");
let ms = new Date(2027, 1, 5, 12, 30, 0).getTime(), state = null, endings = 0;
const day = ms;
const init = () =>
  makeClock({
    now: () => ms,
    read: () => state,
    write: (s) => state = structuredClone(s),
    done: () => endings++,
  });
let c = init(), snap = () => c.state();
assert.equal(snap().minutes, 25);
assert.equal(c.configure("focus", 0), false);
assert.equal(c.configure("focus", 721), false);
assert.equal(c.configure("focus", 5), true);
assert.equal(c.addTask("Read a page"), true);
assert.equal(c.start("12:31"), true);
assert.equal(snap().phase, "scheduled");
ms += 60000;
c.tick();
assert.equal(snap().phase, "running");
ms += 60000;
c.toggle();
assert.equal(snap().phase, "paused");
assert.equal(snap().ms, 240000);
ms += 180000;
c.tick();
assert.equal(snap().ms, 240000);
c.toggle();
assert.equal(snap().phase, "running");
ms += 239999;
c = init();
c.tick();
assert.equal(snap().ms, 1);
ms++;
c.tick();
assert.equal(snap().phase, "complete");
assert.equal(snap().ledger[0].name, "Read a page");
c.tick();
assert.equal(snap().count, 1);
assert.equal(endings, 1);
c.mark(0);
assert.equal(snap().ledger[0].done, true);
for (let i = 0; i < 3; i++) {
  assert(c.start());
  ms += 300000;
  c.tick();
  assert.equal(snap().count, i + 2);
}
assert.equal(snap().credits, 1);
assert.equal(badgeFor(snap().count)[1], "状元");
c.longBreak();
assert.equal(snap().minutes, 15);
ms += 900000;
c.tick();
assert.equal(snap().credits, 0);
assert.equal(snap().count, 4);
assert.equal(snap().lifetime, 4);
assert.equal(endings, 5);
ms = day + 86400000;
c.tick();
assert.equal(snap().count, 0);
assert.equal(snap().lifetime, 4);
assert.equal(snap().ledger.length, 4);
assert.equal(c.start("12:25"), true);
assert.equal(new Date(snap().at).getDate(), 7);
c.reset();
assert.equal(snap().phase, "idle");
assert.equal(sayings.length, 60);
assert.equal(new Set(sayings.map((s) => s.han)).size, 60);
let deck = {}, used = [];
for (let i = 0; i < 60; i++) {
  let p = chooseSaying(deck, "all");
  used.push(p.index);
  deck = p.state;
}
assert.equal(new Set(used).size, 60);
assert.equal(signs.length, 12);
assert(signs.every((s) => s.lines.length === 2 && s.lines.every((v) => v.han && v.py && v.en)));
assert.equal(signs[7].lines[0].han, "三羊开泰");
assert.equal(timerSaying("focus", "idle").han, "一马当先");
assert.equal(timerSaying("focus", "running").en, "Give it your full attention.");
assert.equal(timerSaying("focus", "complete").en, "Swift success!");
assert.equal(timerSaying("break", "running").en, "Balance work with rest.");
assert.equal(timerSaying("break", "complete").han, "整装待发");
assert.equal(timerSaying("break", "complete").en, "Ready to go again.");
assert.equal(signs[6].lines[0].en, "May success come swiftly!");
assert.equal(signs[6].lines[0].en, sayings.find((s) => s.han === "马到成功").en);
assert.equal(sayings.find((s) => s.han === "同舟共济").en, "Pull together through hard times.");
assert(sayings.every((s) => s.py && s.en && s.en.length < 72));
assert.equal(new Set(signs.flatMap((sign) => sign.lines.map((s) => s.han))).size, 24);
console.log(
  "PASS duration limits, schedule, pause, reopen, exactly-once completion, task seal, four ranks, 15-minute reward, next day, 60 distinct idioms and 24 greetings",
);
