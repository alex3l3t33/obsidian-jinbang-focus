const cnyTable = {
  2025: 129,
  2026: 217,
  2027: 206,
  2028: 126,
  2029: 213,
  2030: 203,
  2031: 123,
  2032: 211,
  2033: 131,
  2034: 219,
  2035: 208,
  2036: 128,
  2037: 215,
  2038: 204,
};
const assert = require("node:assert/strict");
let zones = [
  "Pacific/Honolulu",
  "Europe/Paris",
  "Asia/Shanghai",
  "Asia/Kathmandu",
  "America/New_York",
  "Pacific/Kiritimati",
  "Pacific/Auckland",
];
let checked = 0;
for (let zone of zones) {
  process.env.TZ = zone;
  for (let y of Object.keys(cnyTable)) {
    let v = cnyTable[y];
    let tm = new Date(+y, Math.floor(v / 100) - 1, v % 100, 0, 0, 0, 0);
    let q = localDateInfo(new Date(tm.getTime() - 1), "chinese"), p = localDateInfo(tm, "chinese");
    assert.equal(q.year, y - 1);
    assert.equal(p.year, +y);
    assert(p.label.endsWith("Month 1 · Day 1"));
    assert.equal((q.sign + 1) % 12, p.sign);
    checked++;
  }
  let t = new Date(2027, 1, 5, 23, 59, 15).getTime(),
    c = makeClock({
      now: () => t,
      read: () => ({ ringing: false, focus: 1 }),
      write: () => {},
      done: () => {},
    });
  c.start();
  t += 60000;
  c.tick();
  assert.equal(c.state().count, 1);
  assert.equal(almanac(new Date(t)).day, 1);
  assert.equal(dayKey(t), "2027-2-6");
}
console.log(
  "PASS",
  checked,
  "lunar year transitions plus seven sessions ending across midnight in",
  zones,
);
