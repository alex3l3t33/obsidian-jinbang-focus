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
const RealDate = Date;
let ms = new Date(2027, 1, 5, 23, 59, 59).getTime();
const fns = {};
let tcb = null;
global.Date = class extends RealDate {
  constructor(...a) {
    super(...(a.length ? a : [ms]));
  }
  static now() {
    return ms;
  }
};
const doc = {
  defaultView: {
    setInterval(fn, interval) {
      assert.equal(interval, 1000);
      tcb = fn;
      return 3;
    },
    addEventListener(e, fn) {
      fns[e] = fn;
    },
    removeEventListener() {},
    clearInterval() {
      tcb = null;
    },
  },
  createElement() {
    return { ownerDocument: doc, setAttribute() {}, addEventListener() {}, appendChild() {} };
  },
  addEventListener(e, fn) {
    fns[e] = fn;
  },
  removeEventListener() {},
};
let updates = [];
const off = calendarBar(
  { ownerDocument: doc, appendChild() {} },
  () => "gregory",
  () => {},
  (s) => updates.push(s),
);
assert.equal(updates[0].sign, 6);
ms += 1000;
tcb();
assert.equal(updates.at(-1).sign, 7);
console.log(
  "Gregorian midnight",
  updates.map((x) => [x.label, signs[x.sign].name, signs[x.sign].lines[0].han]),
);
ms = new Date(2028, 0, 26, 12).getTime();
fns.focus();
assert.equal(updates.at(-1).sign, 8);
console.log("After wake", updates.at(-1));
for (const [year, v] of Object.entries(cnyTable)) {
  let t = new Date(+year, Math.floor(v / 100) - 1, v % 100, 0, 0, 0).getTime();
  assert.equal(localDateInfo(new Date(t - 1), "gregory").year, year - 1);
  assert.equal(localDateInfo(new Date(t), "gregory").year, +year);
}
console.log("14 New Year dates tested one millisecond before and at local midnight");
const NativeDTF = Intl.DateTimeFormat;
Intl.DateTimeFormat = function (locale, opts) {
  if (!locale && !opts) return new NativeDTF("en-u-ca-chinese");
  return new NativeDTF(locale, opts);
};
let direct = localDateInfo(new Date(), "system");
assert.equal(direct.cal, "chinese");
assert.equal(direct.year, 2028);
assert.equal(direct.sign, 8);
console.log("Device calendar test", direct);
Intl.DateTimeFormat = NativeDTF;
off();
assert.equal(tcb, null);
