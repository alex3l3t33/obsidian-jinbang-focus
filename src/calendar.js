"use strict";
const signs = [{
  "name": "Rat 鼠",
  "lines": [{ "han": "鼠年大吉", "py": "shǔ nián dà jí", "en": "Wishing you good fortune in the Year of the Rat!", "z": 0 }, {
    "han": "金鼠送福",
    "py": "jīn shǔ sòng fú",
    "en": "May the golden rat bring you good fortune!",
    "z": 0,
  }],
}, {
  "name": "Ox 牛",
  "lines": [{ "han": "牛气冲天", "py": "niú qì chōng tiān", "en": "Here’s to a year of soaring success!", "z": 1 }, {
    "han": "牛转乾坤",
    "py": "niú zhuǎn qián kūn",
    "en": "May your luck take a turn for the better!",
    "z": 1,
  }],
}, {
  "name": "Tiger 虎",
  "lines": [
    { "han": "虎虎生威", "py": "hǔ hǔ shēng wēi", "en": "May you face the year with strength and confidence!", "z": 2 },
    {
      "han": "如虎添翼",
      "py": "rú hǔ tiān yì",
      "en": "May you go from strength to strength!",
      "z": 2,
    },
  ],
}, {
  "name": "Rabbit 兔",
  "lines": [{ "han": "前兔似锦", "py": "qián tù sì jǐn", "en": "Here’s to a bright future!", "z": 3 }, {
    "han": "扬眉兔气",
    "py": "yáng méi tù qì",
    "en": "May you have every reason to hold your head high!",
    "z": 3,
  }],
}, {
  "name": "Dragon 龙",
  "lines": [{ "han": "龙马精神", "py": "lóng mǎ jīng shén", "en": "Wishing you good health and boundless energy!", "z": 4 }, {
    "han": "龙腾虎跃",
    "py": "lóng téng hǔ yuè",
    "en": "Here’s to a year full of energy and excitement!",
    "z": 4,
  }],
}, {
  "name": "Snake 蛇",
  "lines": [{
    "han": "金蛇献瑞",
    "py": "jīn shé xiàn ruì",
    "en": "May the golden snake usher in a lucky year!",
    "z": 5,
  }, { "han": "蛇年如意", "py": "shé nián rú yì", "en": "May all your wishes come true in the Year of the Snake!", "z": 5 }],
}, {
  "name": "Horse 马",
  "lines": [{ "han": "马到成功", "py": "mǎ dào chéng gōng", "en": "May success come swiftly!", "z": 6 }, {
    "han": "一马当先",
    "py": "yì mǎ dāng xiān",
    "en": "May you lead the way!",
    "z": 6,
  }],
}, {
  "name": "Goat 羊",
  "lines": [{ "han": "三羊开泰", "py": "sān yáng kāi tài", "en": "May the new year bring peace and prosperity!", "z": 7 }, {
    "han": "喜气洋洋",
    "py": "xǐ qì yáng yáng",
    "en": "May your year be filled with joy!",
    "z": 7,
  }],
}, {
  "name": "Monkey 猴",
  "lines": [{
    "han": "金猴献瑞",
    "py": "jīn hóu xiàn ruì",
    "en": "May the golden monkey bring you good fortune!",
    "z": 8,
  }, {
    "han": "灵猴献瑞",
    "py": "líng hóu xiàn ruì",
    "en": "May the clever monkey bring you luck!",
    "z": 8,
  }],
}, {
  "name": "Rooster 鸡",
  "lines": [{
    "han": "金鸡报晓",
    "py": "jīn jī bào xiǎo",
    "en": "May the golden rooster herald a fresh start!",
    "z": 9,
  }, { "han": "大吉大利", "py": "dà jí dà lì", "en": "Wishing you good luck and prosperity!", "z": 9 }],
}, {
  "name": "Dog 狗",
  "lines": [{ "han": "旺旺大吉", "py": "wàng wàng dà jí", "en": "May good fortune be yours all year!", "z": 10 }, {
    "han": "狗年旺旺",
    "py": "gǒu nián wàng wàng",
    "en": "May you prosper in the Year of the Dog!",
    "z": 10,
  }],
}, {
  "name": "Pig 猪",
  "lines": [
    { "han": "诸事顺利", "py": "zhū shì shùn lì", "en": "May everything go your way!", "z": 11 },
    { "han": "金猪送福", "py": "jīn zhū sòng fú", "en": "May the golden pig bring you good fortune!", "z": 11 },
  ],
}];
// Lunar New Year dates from Hong Kong Observatory conversion tables, 2025–2038.
// Month starts are UTC day numbers for local calendar dates. A negative value denotes a leap month.
// https://www.hko.gov.hk/en/gts/time/conversion1_text.htm
const starts = {
  "2024": [20058, 20088],
  "2025": [20117, 20147, 20176, 20206, 20235, 20264, -20294, 20323, 20353, 20382, 20412, 20442, 20472],
  "2026": [20501, 20531, 20560, 20590, 20619, 20648, 20678, 20707, 20736, 20766, 20796, 20826],
  "2027": [20855, 20885, 20915, 20944, 20974, 21003, 21032, 21062, 21091, 21120, 21150, 21180],
  "2028": [21209, 21239, 21269, 21299, 21328, -21358, 21387, 21416, 21446, 21475, 21504, 21534, 21564],
  "2029": [21593, 21623, 21653, 21682, 21712, 21741, 21771, 21800, 21830, 21859, 21888, 21918],
  "2030": [21948, 21977, 22007, 22036, 22066, 22096, 22125, 22155, 22184, 22214, 22243, 22273],
  "2031": [22302, 22331, 22361, -22391, 22420, 22450, 22479, 22509, 22539, 22568, 22598, 22627, 22657],
  "2032": [22686, 22716, 22745, 22774, 22804, 22833, 22863, 22893, 22922, 22952, 22982, 23011],
  "2033": [23041, 23070, 23100, 23129, 23158, 23188, 23217, 23247, 23276, 23306, 23336, -23366, 23395],
  "2034": [23425, 23454, 23484, 23513, 23542, 23572, 23601, 23631, 23660, 23690, 23720, 23749],
  "2035": [23779, 23809, 23838, 23868, 23897, 23926, 23956, 23985, 24014, 24044, 24074, 24103],
  "2036": [24133, 24163, 24193, 24222, 24252, 24281, -24310, 24340, 24369, 24398, 24428, 24457, 24487],
  "2037": [24517, 24547, 24577, 24606, 24636, 24665, 24694, 24724, 24753, 24782, 24812, 24841],
  "2038": [24871, 24901, 24931, 24960, 24990, 25019, 25049, 25078, 25108, 25137, 25166, 25196],
  "2039": [25225],
};
function almanac(d) {
  const year = d.getFullYear();
  if (year < 2025 || year > 2038) return;
  const day = Date.UTC(year, d.getMonth(), d.getDate()) / 86400000;
  const ry = day < starts[year][0] ? year - 1 : year;
  const values = starts[ry];
  let month = ry === 2024 ? 10 : 0, found;
  for (const n of values) {
    const start = Math.abs(n);
    if (day < start) break;
    if (n > 0) month++;
    found = { year: ry, month, leap: n < 0, day: day - start + 1 };
  }
  return found;
}
function lunarYear(date = new Date()) {
  const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
  const recorded = almanac(date);
  if (recorded) return recorded.year;
  const lunar = new Intl.DateTimeFormat("en-u-ca-chinese", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Shanghai",
  });
  const part = lunar.formatToParts(new Date(Date.UTC(y, m - 1, d, 4))).find((x) =>
    x.type === "relatedYear"
  );
  return part ? Number(part.value) : y;
}
const currentSign = () => localDateInfo().sign;
function zodiacArt(el, n) {
  el.classList.add("cy-animal");
  el.style.setProperty("--zx", ((n % 4) * 100 / 3) + "%");
  el.style.setProperty("--zy", (Math.floor(n / 4) * 50) + "%");
}
const motto = {
  start: { han: "一马当先", py: "yì mǎ dāng xiān", en: "Take the lead." },
  running: { han: "专心致志", py: "zhuān xīn zhì zhì", en: "Give it your full attention." },
  rest: { han: "劳逸结合", py: "láo yì jié hé", en: "Balance work with rest." },
  finish: { han: "马到成功", py: "mǎ dào chéng gōng", en: "Swift success!" },
  ready: { han: "整装待发", py: "zhěng zhuāng dài fā", en: "Ready to go again." },
};
const incenseTime = "一炷香 · yí zhù xiāng · The time it takes an incense stick to burn.";
function timerSaying(mode, phase) {
  if (mode === "break") return phase === "complete" ? motto.ready : motto.rest;
  if (phase === "complete") return motto.finish;
  return phase === "running" || phase === "paused" ? motto.running : motto.start;
}
const ranks = [[1, "秀才", "xiùcai", "Student"], [2, "举人", "jǔrén", "Graduate"], [
  3,
  "进士",
  "jìnshì",
  "Scholar",
], [4, "状元", "zhuàngyuan", "Top scholar"]];
function badgeFor(n) {
  return ranks.filter((r) => n >= r[0]).at(-1) || [0, "学子", "xuézǐ", "Learner"];
}
const toneGong = () => {
  let ctx;
  function warm() {
    try {
      if (!ctx || ctx.state === "closed") ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
    } catch { /* The visual countdown is available when audio is unavailable. */ }
  }
  function ring() {
    warm();
    if (!ctx) return;
    const t = ctx.currentTime;
    for (
      const [hz, vol, duration] of [
        [338, .128, 2.1],
        [470, .061, 1.58],
        [722, .025, 1.35],
        [1035, .019, .78],
        [1495, .01, .46],
        [1978, .008, .18],
      ]
    ) {
      const o = ctx.createOscillator(), gain = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(hz * 1.04, t);
      o.frequency.exponentialRampToValueAtTime(hz, t + .13);
      gain.gain.setValueAtTime(.0001, t);
      gain.gain.exponentialRampToValueAtTime(vol, t + .009);
      gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
      o.connect(gain);
      gain.connect(ctx.destination);
      o.start(t);
      o.stop(t + duration + .01);
    }
  }
  return {
    warm,
    ring,
    close: () => {
      if (ctx && ctx.state !== "closed") ctx.close().catch(() => {});
    },
  };
};
function localDateInfo(d = new Date(), format = "system") {
  const y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  const deviceCalendar = new Intl.DateTimeFormat().resolvedOptions().calendar;
  if (deviceCalendar === "chinese" && format !== "gregory") {
    const direct = new Intl.DateTimeFormat(undefined, {
      calendar: "chinese",
      numberingSystem: "latn",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    });
    const parts = direct.formatToParts(d);
    const fromDevice = Number(parts.find((p) => p.type === "relatedYear")?.value);
    const yr = fromDevice ||
      Number(
        new Intl.DateTimeFormat("en-u-ca-chinese", { year: "numeric" }).formatToParts(d).find((p) =>
          p.type === "relatedYear"
        )?.value,
      );
    return {
      label: direct.format(d),
      sign: ((yr - 4) % 12 + 12) % 12,
      cal: "chinese",
      year: yr,
      day: dayKey(d),
    };
  }
  const lunar = lunarYear(d), sign = ((lunar - 4) % 12 + 12) % 12;
  const device = new Intl.DateTimeFormat().resolvedOptions().calendar;
  const cal = format === "system" ? device : format;
  let label;
  if (cal === "chinese") {
    const record = almanac(d);
    if (record) {
      label = "Lunar " + record.year + " · " + (record.leap ? "Leap month " : "Month ") + record.month +
        " · Day " + record.day;
    } else {
      const chinaNoon = new Date(Date.UTC(y, m, day, 4));
      const parts = new Intl.DateTimeFormat("en-u-ca-chinese", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
        timeZone: "Asia/Shanghai",
      }).formatToParts(chinaNoon);
      const mon = parts.find((p) => p.type === "month")?.value,
        dd = parts.find((p) => p.type === "day")?.value;
      label = "Lunar " + lunar + " · " + (/bis|leap/i.test(mon) ? "Leap month " : "Month ") +
        parseInt(mon) + " · Day " + dd;
    }
  } else {label = new Intl.DateTimeFormat(undefined, {
      calendar: cal,
      year: "numeric",
      month: "short",
      day: "numeric",
      weekday: "short",
    }).format(d);}
  return { label, sign, cal, year: lunar, day: dayKey(d) };
}
function calendarBar(parent, read, write, onChange) {
  const wrap = node(parent, "div", "cy-calendar"), line = node(wrap, "div", "cy-date");
  const menu = node(wrap, "select", "cy-calendar-mode");
  menu.setAttribute("aria-label", "Calendar display");
  for (
    const [key, name] of [["system", "Device calendar"], ["gregory", "Gregorian"], [
      "chinese",
      "Chinese lunar",
    ]]
  ) {
    const option = node(menu, "option", "", name);
    option.value = key;
  }
  menu.value = read() || "system";
  if (!menu.value) menu.value = "system";
  let old = "";
  function update(force = false) {
    const d = new Date(), stamp = dayKey(d) + "-" + d.getTimezoneOffset() + "-" + menu.value;
    if (!force && old === stamp) return;
    old = stamp;
    const data = localDateInfo(d, menu.value);
    line.textContent = data.label + " · " + signs[data.sign].name;
    if (onChange) onChange(data);
  }
  menu.addEventListener("change", () => {
    write(menu.value);
    update(true);
  });
  const doc = parent.ownerDocument, win = doc.defaultView;
  const refresh = () => update(true);
  const timer = win.setInterval(() => update(), 1000);
  win.addEventListener("focus", refresh);
  doc.addEventListener("visibilitychange", refresh);
  update(true);
  return () => {
    win.clearInterval(timer);
    win.removeEventListener("focus", refresh);
    doc.removeEventListener("visibilitychange", refresh);
  };
}
