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
/* Jinbang • shared offline timer, notice and language components. */
const groups = [
  { "title": "Starting well", "zh": "开局" },
  { "title": "Daily effort", "zh": "积累" },
  { "title": "Perseverance", "zh": "坚持" },
  { "title": "Focus", "zh": "专注" },
  { "title": "Learning & exams", "zh": "学业" },
  { "title": "Ambition", "zh": "志向" },
  { "title": "Resilience", "zh": "逆境" },
  { "title": "Working together", "zh": "合作" },
  { "title": "Career & growth", "zh": "事业" },
  { "title": "Achievement", "zh": "收获" },
];
const sayings = [
  { "han": "马到成功", "py": "mǎ dào chéng gōng", "en": "May success come swiftly!", "g": 0 },
  { "han": "旗开得胜", "py": "qí kāi dé shèng", "en": "Get off to a winning start.", "g": 0 },
  { "han": "一鸣惊人", "py": "yì míng jīng rén", "en": "A single brilliant feat can make your name.", "g": 0 },
  { "han": "一马当先", "py": "yì mǎ dāng xiān", "en": "Take the lead.", "g": 0 },
  { "han": "一帆风顺", "py": "yì fān fēng shùn", "en": "May everything go smoothly.", "g": 0 },
  { "han": "势如破竹", "py": "shì rú pò zhú", "en": "You’re on an unstoppable winning streak.", "g": 0 },
  {
    "han": "水滴石穿",
    "py": "shuǐ dī shí chuān",
    "en": "Persistence overcomes even the toughest obstacles.",
    "g": 1,
  },
  { "han": "日积月累", "py": "rì jī yuè lěi", "en": "Small efforts add up over time.", "g": 1 },
  { "han": "积少成多", "py": "jī shǎo chéng duō", "en": "Every little bit adds up.", "g": 1 },
  { "han": "聚沙成塔", "py": "jù shā chéng tǎ", "en": "Small contributions can add up to something great.", "g": 1 },
  { "han": "循序渐进", "py": "xún xù jiàn jìn", "en": "Build your skills one step at a time.", "g": 1 },
  { "han": "熟能生巧", "py": "shú néng shēng qiǎo", "en": "Practice makes perfect.", "g": 1 },
  { "han": "持之以恒", "py": "chí zhī yǐ héng", "en": "Keep at it, day after day.", "g": 2 },
  { "han": "锲而不舍", "py": "qiè ér bù shě", "en": "Stick with it, even when it gets hard.", "g": 2 },
  { "han": "坚持不懈", "py": "jiān chí bú xiè", "en": "Keep going without letting up.", "g": 2 },
  {
    "han": "磨杵成针",
    "py": "mó chǔ chéng zhēn",
    "en": "With persistence, even the hardest task is possible.",
    "g": 2,
  },
  {
    "han": "绳锯木断",
    "py": "shéng jù mù duàn",
    "en": "Small, steady efforts can break through barriers.",
    "g": 2,
  },
  { "han": "坚韧不拔", "py": "jiān rèn bù bá", "en": "Stand firm in the face of hardship.", "g": 2 },
  { "han": "专心致志", "py": "zhuān xīn zhì zhì", "en": "Give it your full attention.", "g": 3 },
  { "han": "全神贯注", "py": "quán shén guàn zhù", "en": "Focus completely on the task at hand.", "g": 3 },
  { "han": "聚精会神", "py": "jù jīng huì shén", "en": "Concentrate on what you’re doing.", "g": 3 },
  { "han": "一心一意", "py": "yì xīn yí yì", "en": "Put your whole heart into it.", "g": 3 },
  { "han": "心无旁骛", "py": "xīn wú páng wù", "en": "Let nothing distract you.", "g": 3 },
  { "han": "精益求精", "py": "jīng yì qiú jīng", "en": "Make good work even better.", "g": 3 },
  { "han": "温故知新", "py": "wēn gù zhī xīn", "en": "Revisit what you know to gain fresh insight.", "g": 4 },
  { "han": "学以致用", "py": "xué yǐ zhì yòng", "en": "Put what you learn into practice.", "g": 4 },
  {
    "han": "勤能补拙",
    "py": "qín néng bǔ zhuō",
    "en": "Hard work can make up for a lack of natural ability.",
    "g": 4,
  },
  {
    "han": "举一反三",
    "py": "jǔ yì fǎn sān",
    "en": "Apply what you learn in one situation to others.",
    "g": 4,
  },
  { "han": "名列前茅", "py": "míng liè qián máo", "en": "Rank among the best.", "g": 4 },
  {
    "han": "金榜题名",
    "py": "jīn bǎng tí míng",
    "en": "May you pass your exams with flying colors!",
    "g": 4,
  },
  { "han": "志存高远", "py": "zhì cún gāo yuǎn", "en": "Set your sights high.", "g": 5 },
  { "han": "大展宏图", "py": "dà zhǎn hóng tú", "en": "Put your boldest plans into action.", "g": 5 },
  {
    "han": "乘风破浪",
    "py": "chéng fēng pò làng",
    "en": "Press ahead, whatever stands in your way.",
    "g": 5,
  },
  { "han": "鹏程万里", "py": "péng chéng wàn lǐ", "en": "You have a great future ahead of you.", "g": 5 },
  { "han": "大有作为", "py": "dà yǒu zuò wéi", "en": "You can accomplish great things.", "g": 5 },
  {
    "han": "前程似锦",
    "py": "qián chéng sì jǐn",
    "en": "A bright future awaits you.",
    "g": 5,
  },
  {
    "han": "百折不挠",
    "py": "bǎi zhé bù náo",
    "en": "However often you stumble, keep going.",
    "g": 6,
  },
  { "han": "东山再起", "py": "dōng shān zài qǐ", "en": "Make a comeback after a setback.", "g": 6 },
  { "han": "柳暗花明", "py": "liǔ àn huā míng", "en": "Just when all seems lost, a way forward appears.", "g": 6 },
  { "han": "苦尽甘来", "py": "kǔ jìn gān lái", "en": "Hard times give way to better days.", "g": 6 },
  { "han": "转败为胜", "py": "zhuǎn bài wéi shèng", "en": "Turn defeat into victory.", "g": 6 },
  { "han": "迎难而上", "py": "yíng nán ér shàng", "en": "Face the challenge head-on.", "g": 6 },
  { "han": "同心协力", "py": "tóng xīn xié lì", "en": "Work together toward a common goal.", "g": 7 },
  {
    "han": "众志成城",
    "py": "zhòng zhì chéng chéng",
    "en": "There’s strength in unity.",
    "g": 7,
  },
  {
    "han": "集思广益",
    "py": "jí sī guǎng yì",
    "en": "Draw on everyone’s ideas to find a better solution.",
    "g": 7,
  },
  { "han": "群策群力", "py": "qún cè qún lì", "en": "Put your heads together and share the work.", "g": 7 },
  {
    "han": "同舟共济",
    "py": "tóng zhōu gòng jì",
    "en": "Pull together through hard times.",
    "g": 7,
  },
  {
    "han": "相辅相成",
    "py": "xiāng fǔ xiāng chéng",
    "en": "Each brings out the best in the other.",
    "g": 7,
  },
  {
    "han": "步步高升",
    "py": "bù bù gāo shēng",
    "en": "May you keep rising through the ranks.",
    "g": 8,
  },
  {
    "han": "蒸蒸日上",
    "py": "zhēng zhēng rì shàng",
    "en": "Go from strength to strength.",
    "g": 8,
  },
  { "han": "欣欣向荣", "py": "xīn xīn xiàng róng", "en": "Grow and flourish.", "g": 8 },
  { "han": "如鱼得水", "py": "rú yú dé shuǐ", "en": "You’re in your element.", "g": 8 },
  { "han": "日新月异", "py": "rì xīn yuè yì", "en": "Make rapid progress day by day.", "g": 8 },
  { "han": "如虎添翼", "py": "rú hǔ tiān yì", "en": "The right support makes you even stronger.", "g": 8 },
  {
    "han": "事半功倍",
    "py": "shì bàn gōng bèi",
    "en": "Get twice the results with half the effort.",
    "g": 9,
  },
  {
    "han": "水到渠成",
    "py": "shuǐ dào qú chéng",
    "en": "When the conditions are right, success follows naturally.",
    "g": 9,
  },
  { "han": "瓜熟蒂落", "py": "guā shú dì luò", "en": "Things fall into place when the time is right.", "g": 9 },
  {
    "han": "功成名就",
    "py": "gōng chéng míng jiù",
    "en": "Earn recognition for your achievements.",
    "g": 9,
  },
  { "han": "大功告成", "py": "dà gōng gào chéng", "en": "You did it! The job is done.", "g": 9 },
  { "han": "满载而归", "py": "mǎn zài ér guī", "en": "Come back with plenty to show for your efforts.", "g": 9 },
];
const initialOrder = [0, 6, 7, 12, 18];
const allowedGroup = (x) => /^\d+$/.test(String(x)) && Number(x) < groups.length;
function chooseSaying(saved, selected) {
  const key = allowedGroup(selected) ? String(selected) : "all";
  const pool = sayings.map((_, i) => i).filter((i) => key === "all" || sayings[i].g === Number(key));
  const history = Array.isArray(saved?.used)
    ? Array.from(new Set(saved.used.filter((i) => pool.includes(i))))
    : [];
  let remaining = pool.filter((i) => !history.includes(i));
  if (!remaining.length) {
    remaining = pool.slice();
    history.length = 0;
  }
  const first = saved?.started !== true;
  const guided = key === "all" && first ? initialOrder.find((i) => remaining.includes(i)) : undefined;
  const choices = remaining.filter((i) => i !== saved?.last);
  const batch = choices.length ? choices : remaining;
  const index = guided ?? (first ? batch[0] : batch[Math.floor(Math.random() * batch.length)]);
  history.push(index);
  return {
    index,
    state: {
      used: history,
      last: index,
      started: !first || key !== "all" || index === initialOrder.at(-1),
    },
  };
}
const dayKey = (stamp) => {
  const d = new Date(stamp);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
};
function countdown(ms) {
  const secs = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(secs / 60)).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0");
}
function makeClock({ read, write, done, now = () => Date.now() }) {
  const initial = read() || {};
  const gong = toneGong();
  let ringing = initial.ringing !== false;
  let lifetime = Number.isSafeInteger(initial.lifetime) ? Math.max(0, initial.lifetime) : 0;
  let goal = Number.isInteger(initial.goal) && initial.goal > 0 && initial.goal <= 12 ? initial.goal : 4;
  let credits = Math.min(999, Math.max(0, Number(initial.credits) || 0));
  const tasks = Array.isArray(initial.tasks)
    ? initial.tasks.filter((x) => typeof x?.name === "string").slice(0, 80)
    : [];
  let long = !!initial.long, active = initial.active || "", bound = initial.bound || "";
  let serial = initial.serial || 0;
  let ledger = Array.isArray(initial.ledger)
    ? initial.ledger.filter((x) => Number.isFinite(x?.t) && typeof x.name === "string").slice(-400)
    : [];
  const validMins = (x) => Number.isInteger(x) && x >= 1 && x <= 720;
  let mode = initial.mode === "break" ? "break" : "focus";
  const lengths = {
    focus: validMins(initial.focus) ? initial.focus : 25,
    break: validMins(initial.break) ? initial.break : 5,
  };
  let phase = ["scheduled", "running", "paused", "complete"].includes(initial.phase)
    ? initial.phase
    : "idle";
  let remaining = Number.isFinite(initial.remaining)
    ? Math.max(0, initial.remaining)
    : lengths[mode] * 60000;
  let at = Number(initial.at) || 0, end = Number(initial.end) || 0;
  let countDay = initial.countDay || dayKey(now()),
    count = Number.isSafeInteger(initial.count) && initial.count >= 0 ? initial.count : 0;
  if ((phase === "scheduled" || phase === "running") && (!end || !at)) phase = "idle";
  const listeners = new Set();
  const save = () =>
    write({
      ...lengths,
      phase,
      mode,
      at,
      end,
      remaining,
      countDay,
      count,
      lifetime,
      goal,
      credits,
      ringing,
      ledger,
      tasks,
      long,
      active,
      bound,
      serial,
    });
  function state() {
    const stamp = now(), total = (long ? 15 : lengths[mode]) * 60000;
    const ms = phase === "running"
      ? Math.max(0, end - stamp)
      : phase === "idle" || phase === "scheduled"
      ? total
      : remaining;
    return {
      phase,
      mode,
      at,
      end,
      ms,
      total,
      count,
      goal,
      lifetime,
      credits,
      ringing,
      long,
      tasks,
      ledger,
      active,
      bound,
      minutes: long ? 15 : lengths[mode],
      ...lengths,
    };
  }
  function emit() {
    const snap = state();
    listeners.forEach((f) => f(snap));
  }
  function tick() {
    const t = now();
    if (dayKey(t) !== countDay) {
      countDay = dayKey(t);
      count = 0;
      save();
    }
    if (phase === "scheduled" && t >= at) {
      phase = "running";
      save();
    }
    if (phase === "running" && t >= end) {
      phase = "complete";
      remaining = 0;
      if (mode === "focus") {
        if (dayKey(end) === countDay) count++;
        lifetime++;
        if (lifetime % 4 === 0) credits++;
        const task = tasks.find((x) => x.id === bound);
        ledger.push({
          t: end,
          m: lengths.focus,
          name: task?.name || "Focus",
          id: bound || "free",
          done: !!task?.done,
        });
        ledger = ledger.slice(-400);
      } else if (long) {
        credits = Math.max(0, credits - 1);
        long = false;
      }
      if (ringing && t - end < 60000) gong.ring();
      save();
      emit();
      done(state());
      return;
    }
    emit();
  }
  function reset() {
    long = false;
    phase = "idle";
    at = 0;
    end = 0;
    remaining = (long ? 15 : lengths[mode]) * 60000;
    save();
    emit();
  }
  function configure(kind, m) {
    if (!["focus", "break"].includes(kind) || !validMins(m) || !["idle", "complete"].includes(phase)) {
      return false;
    }
    mode = kind;
    long = false;
    lengths[mode] = m;
    reset();
    return true;
  }
  function start(time = "") {
    if (!["idle", "complete"].includes(phase)) return false;
    const t = now();
    let start = t;
    if (time) {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
      const [h, m] = time.split(":").map(Number), d = new Date(t);
      d.setHours(h, m, 0, 0);
      if (d.getTime() + 60000 <= t) d.setDate(d.getDate() + 1);
      start = Math.max(d.getTime(), t);
    }
    if (ringing) gong.warm();
    bound = mode === "focus" ? active : "";
    at = start;
    remaining = (long ? 15 : lengths[mode]) * 60000;
    end = at + remaining;
    phase = at > t ? "scheduled" : "running";
    save();
    emit();
    return true;
  }
  function toggle() {
    tick();
    if (phase === "running") {
      remaining = Math.max(0, end - now());
      phase = "paused";
    } else if (phase === "paused") {
      if (ringing) gong.warm();
      end = now() + remaining;
      phase = "running";
    } else return;
    save();
    emit();
  }
  function longBreak() {
    if (!credits || !["idle", "complete"].includes(phase)) return;
    mode = "break";
    reset();
    long = true;
    start();
  }
  function addTask(name) {
    name = name.trim().slice(0, 120);
    if (!name || tasks.length >= 80) return false;
    const id = "t" + (++serial);
    tasks.push({ name, done: false, id });
    if (!active) active = id;
    save();
    emit();
    return true;
  }
  function mark(idx) {
    if (tasks[idx]) {
      const target = tasks[idx];
      target.done = !target.done;
      ledger.filter((x) => x.id === target.id && dayKey(x.t) === countDay).forEach((x) =>
        x.done = target.done
      );
      if (target.done && active === target.id) active = tasks.find((x) => !x.done)?.id || "";
      else if (!target.done && !active) active = target.id;
      save();
      emit();
    }
  }
  function removeTask(idx) {
    if (
      tasks[idx]?.done &&
      !(tasks[idx]?.id === bound && ["running", "scheduled", "paused"].includes(phase))
    ) {
      tasks.splice(idx, 1);
      save();
      emit();
    }
  }
  function setGoal(n) {
    if (n >= 1 && n <= 12 && Number.isInteger(n)) {
      goal = n;
      save();
      emit();
    }
  }
  function sound() {
    ringing = !ringing;
    if (ringing) gong.warm();
    save();
    emit();
  }
  return {
    state,
    configure,
    start,
    reset,
    toggle,
    tick,
    selectTask(id) {
      active = id === active ? "" : id;
      save();
      emit();
    },
    addTask,
    mark,
    removeTask,
    longBreak,
    setGoal,
    sound,
    enableAudio() {
      if (ringing && ["running", "scheduled", "paused"].includes(phase)) gong.warm();
    },
    close: gong.close,
    subscribe(f) {
      listeners.add(f);
      f(state());
      return () => listeners.delete(f);
    },
  };
}
function node(parent, tag, cls, content) {
  const el = parent.ownerDocument.createElement(tag);
  if (cls) el.className = cls;
  if (content !== undefined) el.textContent = content;
  parent.appendChild(el);
  return el;
}
function button(parent, cls, name, action) {
  const b = node(parent, "button", cls, name);
  b.type = "button";
  b.addEventListener("click", action);
  return b;
}
function noticeBody(doc, s, complete = false) {
  const frag = doc.createDocumentFragment(), wrap = node(frag, "div", "cy-toast");
  if (s.han) {
    if (Number.isInteger(s.z) && s.z !== 6) {
      wrap.classList.add("cy-ztoast");
      zodiacArt(node(wrap, "div", "cy-zart"), s.z);
    }
    const row = node(wrap, "div", "cy-row");
    node(row, "div", "cy-han", s.han).lang = "zh-Hans";
    const mark = node(row, "span", "cy-mark", complete ? "成" : "志");
    mark.lang = "zh-Hans";
    mark.setAttribute("aria-hidden", "true");
    node(wrap, "div", "cy-py", s.py).lang = "zh-Latn-pinyin";
  }
  node(wrap, "div", "cy-en", s.en).lang = "en";
  return frag;
}
function bamboo(parent, n) {
  const doc = parent.ownerDocument;

  const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 142 30");
  svg.setAttribute("aria-hidden", "true");
  const path = (d, opacity) => {
    const p = doc.createElementNS(svg.namespaceURI, "path");
    p.setAttribute("d", d);
    p.setAttribute("fill", "currentColor");
    p.setAttribute("opacity", String(opacity));
    svg.append(p);
  };
  const offset = Math.max(0, Math.floor((n - 1) / 6) * 6), k = n - offset;
  for (let j = 0; j < 6; j++) {
    const x = 1 + j * 19;
    path("M" + x + " 16q8 1 17 0v5q-8-1-17 0z M" + (x + 16.8) + " 15h1.5v7h-1.5z", k > j ? 1 : .2);
  }
  const tip = 1 + k * 19;
  if (k > 0) {
    path(
      "M" + tip + " 18q-8-13-19-14Q" + (tip - 12) + " 15 " + tip +
        " 18q7-13 22-13-10 11-22 13q13 1 20 9-14-2-20-9Z",
      1,
    );
  }
  parent.replaceChildren(svg);
}

// Single-stroke lining figures. All numerals share the same advance and baseline.
const scrollFigures = [
  "M29 5 C14 5 7 19 7 41 S14 77 29 77 S51 63 51 41 S44 5 29 5Z",
  "M14 20 Q23 16 32 6 Q34 4 34 8 L34 77",
  "M8 24 C10 11 19 5 30 5 C42 5 50 12 50 23 C50 34 42 41 33 49 L10 70 Q7 73 7 76 L51 76",
  "M9 17 C14 8 21 5 30 5 C42 5 49 12 49 22 Q49 38 29 39 L25 39 Q51 39 51 57 C51 70 41 77 28 77 C18 77 11 73 6 65",
  "M41 77 L41 8 Q41 3 37 8 L6 52 Q4 56 8 56 L53 56",
  "M48 6 H16 Q13 6 13 9 L10 36 C16 32 22 30 29 30 C42 30 51 39 51 53 C51 67 42 77 28 77 Q14 77 7 66",
  "M47 13 C43 8 38 5 31 5 C14 5 7 22 7 46 C7 66 15 77 29 77 C42 77 51 67 51 54 C51 41 42 31 29 31 C17 31 8 41 8 54",
  "M7 6 H49 Q53 6 50 11 C35 31 25 51 19 77",
  "M29 39 C16 39 10 31 10 22 C10 12 18 5 29 5 C40 5 48 12 48 22 C48 31 42 39 29 39 C16 39 7 46 7 58 C7 69 16 77 29 77 C42 77 51 69 51 58 C51 46 42 39 29 39Z",
  "M11 69 C15 74 20 77 27 77 C44 77 51 60 51 36 C51 16 43 5 29 5 C16 5 7 15 7 28 C7 41 16 51 29 51 C41 51 50 41 50 28",
];
function mountDigits(parent) {
  const doc = parent.ownerDocument, ns = "http://www.w3.org/2000/svg";
  const digits = node(parent, "div", "cy-digits");
  digits.setAttribute("role", "timer");
  digits.setAttribute("aria-live", "off");
  const text = node(digits, "span", "cy-time-label");
  const svg = doc.createElementNS(ns, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  digits.appendChild(svg);
  let prior = "", glyphs = [];
  return (value) => {
    if (value === prior) return;
    text.textContent = value;
    if (prior.length !== value.length) {
      svg.replaceChildren();
      glyphs = [];
      let pen = 0;
      for (const ch of value) {
        if (ch === ":") {
          for (const y of [26, 57]) {
            const dot = doc.createElementNS(ns, "circle");
            dot.setAttribute("cx", String(pen + 12));
            dot.setAttribute("cy", String(y));
            dot.setAttribute("r", "5.2");
            dot.setAttribute("fill", "currentColor");
            svg.appendChild(dot);
          }
          glyphs.push(null);
          pen += 24;
        } else {
          const path = doc.createElementNS(ns, "path");
          path.setAttribute("transform", "translate(" + pen + " 0)");
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", "currentColor");
          path.setAttribute("stroke-width", "8.6");
          path.setAttribute("stroke-linecap", "round");
          path.setAttribute("stroke-linejoin", "round");
          svg.appendChild(path);
          glyphs.push(path);
          pen += 63;
        }
      }
      svg.setAttribute("viewBox", "-1 -1 " + (pen - 3) + " 84");
    }
    glyphs.forEach((g, i) => {
      if (g && (prior.length !== value.length || prior[i] !== value[i])) {
        g.setAttribute("d", scrollFigures[Number(value[i])]);
      }
    });
    prior = value;
  };
}

function mountTimer(host, clock, context) {
  host.classList.add("cy-timer");
  const stage = node(host, "div", "cy-image");
  const elder = node(stage, "div", "cy-elder");
  elder.setAttribute("role", "img");
  elder.setAttribute("aria-label", "An elderly Chinese palace attendant holds a silk banner.");
  node(stage, "div", "cy-silk");
  node(stage, "div", "cy-hem");
  node(stage, "div", "cy-roller");
  const incense = node(stage, "div", "cy-incense");
  incense.title = incenseTime;
  node(incense, "i", "cy-stick");
  node(incense, "b", "cy-bowl");
  node(stage, "div", "cy-brass");
  node(stage, "div", "cy-mallet");
  const flag = node(stage, "div", "cy-banner");
  const status = node(flag, "div", "cy-kicker");
  const drawDigits = mountDigits(flag);
  const zh = node(flag, "div", "cy-focus", "专心致志");
  zh.lang = "zh-Hans";
  const progress = node(flag, "div", "cy-progress");
  const fill = node(progress, "div", "cy-fill");
  const info = node(host, "div", "cy-info");
  info.setAttribute("role", "status");
  node(host, "div", "cy-scent", incenseTime);
  const modes = node(host, "div", "cy-modes");
  const choose = (kind) => {
    const s = clock.state();
    clock.configure(kind, s[kind]);
    mins.value = String(s[kind]);
    mins.setCustomValidity("");
  };
  const focus = button(modes, "", "Focus", () => choose("focus"));
  const rest = button(modes, "", "Break", () => choose("break"));
  const inputs = node(host, "div", "cy-inputs");
  const mlabel = node(inputs, "label", "cy-label", "Minutes");
  const mins = node(mlabel, "input", "cy-num");
  mins.type = "number";
  mins.min = "1";
  mins.max = "720";
  mins.step = "1";
  mins.required = true;
  mins.inputMode = "numeric";
  const slabel = node(inputs, "label", "cy-label", "Start");
  const when = node(slabel, "select", "cy-when");
  for (const [name, value] of [["Now", "now"], ["At time…", "time"]]) {
    const opt = node(when, "option", "", name);
    opt.value = value;
  }
  const clabel = node(inputs, "label", "cy-label", "Local time");
  const time = node(clabel, "input", "cy-at");
  time.type = "time";
  time.required = true;
  clabel.hidden = true;
  const scheduledLabel = (at) => {
    const d = new Date(at);
    const hh = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return (dayKey(at) === dayKey(Date.now()) ? "Today" : "Tomorrow") + " at " + hh;
  };
  const actions = node(host, "div", "cy-actions");
  const go = button(actions, "cy-go", "Start", () => {
    const s = clock.state();
    if (s.phase === "running" || s.phase === "paused") {
      clock.toggle();
      return;
    }
    if (s.phase === "scheduled") {
      clock.reset();
      when.value = "now";
      clabel.hidden = true;
      render(clock.state());
      return;
    }
    if (!mins.reportValidity()) return;
    if (when.value === "time" && !time.reportValidity()) return;
    if (!clock.configure(s.mode, Number(mins.value))) return;
    clock.start(when.value === "time" ? time.value : "");
  });
  button(actions, "cy-reset", "Reset", () => {
    when.value = "now";
    time.value = "";
    clabel.hidden = true;
    mins.value = String(clock.state().minutes);
    clock.reset();
  });
  const foot = node(host, "div", "cy-daily"), summary = node(foot, "span", "cy-summary");
  const sound = button(foot, "cy-sound", "Gong on", () => clock.sound());
  const seal = node(foot, "span", "cy-stamp", "成");
  seal.lang = "zh-Hans";
  seal.setAttribute("aria-label", "Completed");
  node(host, "p", "cy-footnote", "Keep " + context + " open for the alert.");
  let shown = "", lastPhase = "", prevLong = false;
  mins.value = String(clock.state().minutes);
  const setText = (el, v) => {
    if (el.textContent !== v) el.textContent = v;
  };
  function render(s) {
    const f = s.mode === "focus", phase = s.phase;
    const active = ["running", "paused", "scheduled"].includes(phase), scheduled = phase === "scheduled";
    if ((lastPhase === "scheduled" || lastPhase === "running") && !scheduled) {
      when.value = "now";
      clabel.hidden = true;
    }
    if (scheduled && lastPhase !== "scheduled") {
      when.value = "time";
      const d = new Date(s.at);
      time.value = [d.getHours(), d.getMinutes()].map((n) => String(n).padStart(2, "0")).join(":");
      clabel.hidden = false;
    }
    if (shown !== s.mode || prevLong !== s.long) {
      shown = s.mode;
      prevLong = s.long;
      mins.value = String(s.minutes);
    }
    if (phase !== lastPhase) {
      stage.classList.toggle("cy-end", phase === "complete");
      stage.classList.toggle("cy-burning", phase === "running");
    }
    lastPhase = phase;
    const pc = phase === "complete" ? 1 : Math.max(0, Math.min(1, 1 - s.ms / s.total));
    stage.style.setProperty("--fold", (pc * 22).toFixed(3) + "%");
    stage.style.setProperty("--fuel", ((1 - pc) * 100).toFixed(3) + "%");
    const word = timerSaying(s.mode, phase);
    drawDigits(countdown(s.ms));
    setText(
      status,
      phase === "complete"
        ? "COMPLETE"
        : phase === "paused"
        ? "PAUSED"
        : scheduled
        ? "SCHEDULED"
        : f
        ? "FOCUS"
        : "REST",
    );
    setText(zh, word.han);
    fill.style.setProperty(
      "--cy-progress",
      Math.max(0, Math.min(100, (1 - s.ms / s.total) * 100)) + "%",
    );
    setText(info, word.py + " · " + word.en);
    setText(sound, s.ringing ? "Gong on" : "Gong off");
    sound.setAttribute("aria-pressed", String(s.ringing));
    setText(
      summary,
      scheduled
        ? scheduledLabel(s.at)
        : phase === "complete"
        ? (f ? "Focus complete" : "Break complete")
        : s.count + " focus " + (s.count === 1 ? "session" : "sessions") + " today",
    );

    for (const a of [focus, rest, mins, when, time]) a.disabled = active;
    focus.setAttribute("aria-pressed", String(f));
    rest.setAttribute("aria-pressed", String(!f));
    setText(
      go,
      scheduled
        ? "Cancel start"
        : phase === "running"
        ? "Pause"
        : phase === "paused"
        ? "Resume"
        : when.value === "time"
        ? "Schedule"
        : f
        ? "Start focus"
        : "Start break",
    );
    seal.hidden = phase !== "complete";
  }
  when.addEventListener("change", () => {
    clabel.hidden = when.value !== "time";
    render(clock.state());
    if (!clabel.hidden) time.focus();
  });
  mins.addEventListener("input", () => {
    if (mins.validity.valid) clock.configure(clock.state().mode, Number(mins.value));
  });
  mins.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      go.click();
    }
  });
  return clock.subscribe(render);
}
function makeCourtyard(box, clock) {
  box.classList.add("cy-yard");
  const row = node(box, "div", "cy-rowinfo"),
    rank = node(row, "strong", "cy-rank"),
    score = node(row, "span", "cy-score");
  const details = node(box, "details", "cy-details");
  node(details, "summary", "", "Imperial exam ranks");
  const steps = node(details, "div", "cy-ranks");
  ranks.forEach(([n, z, p, en]) =>
    node(steps, "div", "", z + " · " + p + " · " + en + " · " + n + (n === 1 ? " session" : " sessions"))
  );
  const scene = node(box, "div", "cy-river");
  node(scene, "div", "cy-eaves");
  const lights = node(scene, "div", "cy-lights");
  node(scene, "div", "cy-water");
  const gate = node(scene, "div", "cy-gate");
  node(gate, "span", "", "龍門").lang = "zh-Hant";
  const fish = node(scene, "div", "cy-fish");
  node(fish, "i");
  node(fish, "b");
  const dragon = node(scene, "div", "cy-dragon");
  zodiacArt(dragon, 4);
  const row2 = node(box, "div", "cy-rowinfo");
  const heading = node(row2, "span", "cy-zhtitle", "鲤鱼跃龙门");
  heading.lang = "zh-Hans";
  heading.title = "lǐ yú yuè lóng mén · A breakthrough after hard work";
  const goalLabel = node(row2, "label", "cy-goal", "Daily goal ");
  const goal = node(goalLabel, "select", "");
  for (let i = 1; i <= 12; i++) node(goal, "option", "", i).value = String(i);
  goal.addEventListener("change", () => clock.setGoal(Number(goal.value)));
  const stage = node(box, "div", "cy-caption");
  const tier = node(box, "p", "cy-rankhint");
  const bambooRow = node(box, "div", "cy-rowinfo cy-bmrow");
  const bambooLabel = node(bambooRow, "div", "cy-zhtitle", "节节高升");
  bambooLabel.title = "jié jié gāo shēng · Keep reaching new heights.";
  bambooLabel.lang = "zh-Hans";
  const shoot = node(bambooRow, "div", "cy-bamboo");
  node(box, "div", "cy-caption", "jié jié gāo shēng · Keep reaching new heights.");
  const bambooCount = node(bambooRow, "span", "cy-count");
  const reward = button(box, "cy-reward", "Long break · 15 minutes", () => clock.longBreak());
  const form = node(box, "form", "cy-entry");
  const add = node(form, "input", "");
  add.placeholder = "One small thing to finish";
  add.setAttribute("aria-label", "New task");
  add.maxLength = 120;
  add.required = true;
  const submit = node(form, "button", "", "Add");
  submit.type = "submit";
  const list = node(box, "div", "cy-tasks");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (clock.addTask(add.value)) {
      add.value = "";
      add.focus();
    }
  });
  let prev = "", oldTasks = "";
  return clock.subscribe((s) => {
    const stamp = [s.count, s.goal, s.lifetime, s.credits, s.phase].join("/");
    if (prev !== stamp) {
      prev = stamp;
      const [, h, p, en] = badgeFor(s.count), next = ranks.find((r) => r[0] > s.count);
      rank.textContent = h + " · " + p;
      tier.textContent = en + " · " + s.lifetime +
        (s.lifetime === 1 ? " lifetime session" : " lifetime sessions") +
        (next ? " · " + (next[0] - s.count) + " to " + next[1] : " · Highest rank");
      score.textContent = s.count + " of " + s.goal + " today";
      goal.value = String(s.goal);
      scene.classList.toggle("cy-glow", s.count >= 4);
      scene.classList.toggle("cy-reached", s.count >= s.goal);
      scene.style.setProperty("--swim", String(Math.min(s.count / s.goal, 1) * 61 + 4) + "%");
      const slots = Math.max(4, s.goal, s.count);
      lights.replaceChildren();
      for (let i = 0; i < Math.min(16, slots); i++) {
        const lamp = node(lights, "i", "cy-lamp" + (i < s.count ? " on" : ""));
        lamp.style.setProperty("--i", String(i % 4));
      }
      if (slots > 16) node(lights, "span", "cy-more", "+" + (s.count - 16));
      lights.setAttribute("aria-label", s.count + (s.count === 1 ? " lantern lit" : " lanterns lit"));
      stage.textContent = "lǐ yú yuè lóng mén · " +
        (s.count >= s.goal
          ? "Your hard work paid off!"
          : "Keep striving for a breakthrough.");
      bamboo(shoot, s.count);
      bambooCount.textContent = String(s.count);
      reward.hidden = s.credits < 1;
      reward.textContent = "Long break · 15 min" + (s.credits > 1 ? " × " + s.credits : "");
      reward.disabled = !["idle", "complete"].includes(s.phase);
    }
    const signature = JSON.stringify([s.tasks, s.active]);
    if (oldTasks !== signature) {
      oldTasks = signature;
      list.replaceChildren();
      s.tasks.forEach((v, i) => {
        const item = node(list, "div", "cy-task");
        if (!v.done) {
          const pick = button(
            item,
            "cy-pick",
            v.id === s.active ? "◉" : "○",
            () => clock.selectTask(v.id),
          );
          pick.title = "Assign the next focus session to this task";
          pick.setAttribute("aria-label", "Focus on " + v.name);
          pick.setAttribute("aria-pressed", String(v.id === s.active));
        }
        const check = button(item, "cy-taskcheck", "", () => {
          clock.mark(i);
          list.children[i]?.firstElementChild?.focus();
        });
        check.setAttribute("aria-pressed", String(!!v.done));
        node(check, "span", v.done ? "cy-stamp" : "cy-empty", v.done ? "成" : "");
        node(check, "span", "cy-taskname", v.name);
        if (v.done) {
          const remove = button(item, "cy-remove", "×", () => clock.removeTask(i));
          remove.setAttribute("aria-label", "Remove completed task " + v.name);
        }
      });
      submit.disabled = s.tasks.length >= 80;
    }
  });
}
function mountYear(box, initial, display) {
  box.classList.add("cy-year");
  const choice = node(box, "select", "cy-years");
  choice.setAttribute("aria-label", "Preview an animal year");
  node(choice, "option", "", "Current year").value = "auto";
  signs.forEach((s, i) => node(choice, "option", "", s.name).value = String(i));
  const inside = node(box, "div", "cy-annual");
  const art = node(inside, "div", "cy-yearart");
  const words = node(inside, "div", "cy-blessings");
  let auto = initial;
  function paint() {
    const z = choice.value === "auto" ? auto : Number(choice.value), animal = signs[z];
    zodiacArt(art, z);
    words.replaceChildren();
    node(words, "strong", "cy-yearname", "Year of the " + animal.name);
    animal.lines.forEach((s) => {
      const b = button(words, "cy-wish", "", () => display(s));
      const parts = node(b, "span");
      node(parts, "b", "", s.han).lang = "zh-Hans";
      node(parts, "span", "", s.py);
      node(b, "span", "cy-ymeaning", s.en);
    });
  }
  choice.addEventListener("change", paint);
  paint();
  return (z) => {
    auto = z;
    paint();
  };
}
function makeList(container, clock, sample = false) {
  const paper = node(container, "div", "jb-listpaper");
  const title = node(paper, "div", "jb-listhead");
  node(title, "h2", "", "金榜 Golden list");
  let demo = sample, auto = sample;
  const toggle = button(title, "jb-switch", demo ? "My list" : "See example", () => {
    demo = !demo;
    auto = false;
    last = "";
    paint(clock.state());
  });
  const legend = node(paper, "div", "jb-legend");
  const scroll = node(paper, "div", "jb-overflow"), table = node(scroll, "table", "jb-table");
  const head = node(table, "thead"), row = node(head, "tr");
  ["Task 任务", "Lanterns 灯", "Rank 功名", "Seal 印"].forEach((t) => {
    const th = node(row, "th", "", t);
    th.scope = "col";
  });
  const body = node(table, "tbody");
  const empty = node(
    paper,
    "p",
    "jb-empty",
    "Add a task in the courtyard or complete a focus session to start your Golden List.",
  );
  const examples = [
    ["Write report", 4, true],
    ["Study Chinese", 3, true],
    ["Reply to emails", 2, false],
    ["Plan tomorrow", 1, false],
  ];
  let last = "";
  function paint(s) {
    if (auto && (s.tasks.length || s.ledger.length)) {
      demo = false;
      auto = false;
    }
    const key = JSON.stringify([
      s.ledger.length,
      s.count,
      s.tasks,
      demo,
      dayKey(Date.now()),
      s.lifetime,
    ]);
    if (last === key) return;
    last = key;
    toggle.textContent = demo ? "My list" : "See example";
    legend.textContent = (demo ? "Sample sessions" : "Today’s sessions") +
      " · 步步高升 · Rise through the ranks";
    const map = new Map();
    for (const entry of s.ledger) {
      if (dayKey(entry.t) !== dayKey(Date.now())) continue;
      const r = map.get(entry.id) || [entry.name, 0, false];
      r[1]++;
      r[2] = entry.done;
      map.set(entry.id, r);
    }
    for (const task of s.tasks) map.set(task.id, [task.name, map.get(task.id)?.[1] || 0, task.done]);
    const rows = demo ? examples : Array.from(map.values()).sort((a, b) => b[1] - a[1]);
    body.replaceChildren();
    empty.hidden = rows.length > 0;
    rows.forEach(([name, n, done]) => {
      const tr = node(body, "tr");
      node(tr, "td", "jb-taskname", name);
      const lights = node(tr, "td", "jb-beads");
      if (!n) lights.textContent = "—";
      for (let i = 0; i < Math.min(n, 6); i++) node(lights, "i", "jb-mini");
      if (n > 6) node(lights, "span", "", "+" + (n - 6));
      lights.setAttribute("aria-label", n + (n === 1 ? " session" : " sessions"));
      const [, cn, , en] = badgeFor(n);
      node(tr, "td", "", n ? cn + " " + en : "—");
      const mark = node(tr, "td");
      if (done) node(mark, "span", "cy-stamp", "成").setAttribute("aria-label", "Done");
    });
  }
  return clock.subscribe(paint);
}

/* Jinbang Focus — standalone, offline Obsidian companion. */
const { Plugin, PluginSettingTab, Setting, Notice, Modal } = require("obsidian");

const messages = [
  "One small step counts today.",
  "Welcome back. Begin with the part you know.",
  "You can start again from here.",
  "Give your best idea ten quiet minutes.",
  "Notice one thing you do better than last month.",
  "Your rough draft has a place here.",
  "You can be proud of a quiet win.",
  "A little practice today makes tomorrow easier.",
  "Take a breath. One task is enough to start.",
  "Remember the last hard thing you figured out.",
  "Make the next step small enough to try.",
  "Leave yourself a kind note for tomorrow.",
  "A good question can move you forward.",
  "You’re allowed to learn as you go.",
  "You’ve made room to think. That matters.",
  "Start with a sentence you believe.",
  "Give yourself credit for coming back.",
  "Think of one small thing worth celebrating.",
  "A change of plan can still be progress.",
  "Make a little room for what excites you.",
  "Pick one thing you’d be glad to finish.",
  "Today, try the idea you keep coming back to.",
  "You have time for one thoughtful choice.",
  "Let the first attempt teach you something.",
  "You can ask for help and still own the win.",
  "Your pace can change. Your goal can stay.",
  "Try one small experiment while you’re curious.",
  "Take a moment to see how far you’ve come.",
  "One honest sentence is a good beginning.",
  "Some days, showing up is the win.",
  "Keep the promise you can keep today.",
  "Give a good idea a second chance.",
];
const awayOptions = {
  "0": "Off",
  "1": "1 minute",
  "5": "5 minutes",
  "15": "15 minutes",
  "30": "30 minutes",
  "60": "1 hour",
};
const lastKey = "jinbang-focus:last-built-in";

class JinbangFocus extends Plugin {
  async onload() {
    this.stopped = false;
    this.watched = new Map();
    this.awaySince = null;
    this.firstVisit = true;
    this.timer = null;
    this.notice = null;
    this.lastLine = null;
    const saved = (await this.loadData()) || {};
    if (this.stopped) return;
    this.settings = {
      group: saved.group === "english" || allowedGroup(saved.group) ? String(saved.group) : "all",
      startup: saved.startup !== false,
      minutes: Object.prototype.hasOwnProperty.call(awayOptions, saved.minutes)
        ? String(saved.minutes)
        : "5",
      custom: typeof saved.custom === "string" ? saved.custom : "",
    };
    this.addCommand({
      id: "show-message",
      name: "Show an encouraging message",
      callback: () => this.greet(),
    });
    this.addSettingTab(new MomentsSettings(this.app, this));
    this.prepareFocus();
    const ws = this.app.workspace;
    ws.onLayoutReady(() => {
      if (this.stopped) return;
      this.watch(ws.rootSplit.win || window);
      ws.iterateAllLeaves((leaf) => this.watch(leaf.getContainer()?.win));
      this.registerEvent(ws.on("window-open", (_, win) => this.watch(win)));
      this.registerEvent(ws.on("window-close", (_, win) => {
        this.unwatch(win);
        this.changed();
      }));
      this.changed();
    });
  }

  watch(win) {
    if (!win || this.watched.has(win)) return;
    const doc = win.document;
    const check = () => this.changed();
    const events = [
      [win, "focus"],
      [win, "blur"],
      [win, "pageshow"],
      [doc, "visibilitychange"],
      [doc, "resume"],
    ];
    for (const [source, event] of events) source.addEventListener(event, check);
    this.watched.set(win, () => {
      for (const [source, event] of events) source.removeEventListener(event, check);
    });
  }

  unwatch(win) {
    this.watched.get(win)?.();
    this.watched.delete(win);
  }

  inFront() {
    for (const win of this.watched.keys()) {
      if (!win.closed && !win.document.hidden && win.document.hasFocus()) return true;
    }
    return false;
  }

  changed() {
    if (this.stopped) return;
    window.clearTimeout(this.timer);
    if (!this.inFront()) {
      if (this.awaySince === null) this.awaySince = Date.now();
      return;
    }
    // Focus and visibility events often arrive together. Wait for one stable window.
    this.timer = window.setTimeout(() => {
      if (this.stopped || !this.inFront()) return;
      const minutes = Number(this.settings.minutes);
      const due = this.firstVisit ? this.settings.startup : minutes > 0 && this.awaySince !== null &&
        Date.now() - this.awaySince >= minutes * 60000;
      this.firstVisit = false;
      this.awaySince = null;
      if (due && Date.now() - (this.recentFinish || 0) >= 6500) this.greet();
    }, 550);
  }

  prepareFocus() {
    const key = "jinbang-focus:clock-v1";
    this.clock = makeClock({
      read: () => this.app.loadLocalStorage(key),
      write: (state) => this.app.saveLocalStorage(key, state),
      done: (state) => {
        this.recentFinish = Date.now();
        this.notify(timerSaying(state.mode, "complete"), state.mode === "focus");
      },
    });
    this.addCommand({
      id: "open-focus-banner",
      name: "Open the focus timer",
      callback: () => this.openTimer(),
    });
    this.addCommand({
      id: "daily-effort",
      name: "Show a saying about daily effort",
      callback: () => this.showPhrase("1"),
    });
    for (const kind of ["pointerdown", "keydown"]) {
      this.registerDomEvent(document, kind, () => this.clock.enableAudio());
    }
    this.addRibbonIcon("timer", "Open the focus timer", () => this.openTimer());
    const status = this.addStatusBarItem();
    status.addClass("cy-status");
    status.setAttribute("role", "button");
    status.tabIndex = 0;
    status.setAttribute("aria-label", "Open Jinbang focus timer");
    this.registerDomEvent(status, "click", () => this.openTimer());
    this.registerDomEvent(status, "keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        this.openTimer();
      }
    });
    this.offClock = this.clock.subscribe((s) => {
      const title = s.phase === "idle"
        ? "专注 · Focus"
        : s.phase === "complete"
        ? "成 · Done"
        : s.phase === "scheduled"
        ? "Scheduled · " + new Date(s.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : (s.phase === "paused" ? "Paused" : s.mode === "focus" ? "Focus" : "Break") + " · " +
          countdown(s.ms);
      if (status.textContent !== title) status.textContent = title;
    });
    this.clock.tick();
    this.registerInterval(window.setInterval(() => this.clock.tick(), 500));
  }
  openTimer() {
    if (this.timerModal) return;
    this.timerModal = new BannerModal(this.app, this);
    this.timerModal.open();
  }
  showPhrase(group) {
    if (group === "all") {
      const sign =
          localDateInfo(new Date(), this.app.loadLocalStorage("jinbang-focus:calendar") || "system")
            .sign,
        key = "jinbang-focus:year";
      if (this.app.loadLocalStorage(key) !== sign) {
        this.app.saveLocalStorage(key, sign);
        if (sign !== 6) return this.notify(signs[sign].lines[0]);
      }
    }
    const key = "jinbang-focus:deck:" + group;
    const pick = chooseSaying(this.app.loadLocalStorage(key), group);
    this.app.saveLocalStorage(key, pick.state);
    this.notify(sayings[pick.index]);
  }
  greet() {
    if (this.stopped) return;
    const lines = [...new Set(this.settings.custom.split(/\r?\n/).map((x) => x.trim()).filter(Boolean))];
    if (!lines.length && this.settings.group !== "english") return this.showPhrase(this.settings.group);
    const list = lines.length ? lines : messages;
    const previous = lines.length ? this.lastLine : messages[this.app.loadLocalStorage(lastKey)];
    const options = list.length > 1 ? list.filter((x) => x !== previous) : list;
    const line = options[Math.floor(Math.random() * options.length)];
    this.lastLine = line;
    if (!lines.length) this.app.saveLocalStorage(lastKey, messages.indexOf(line));
    this.notify({ en: line });
  }
  notify(phrase, completed = false) {
    if (this.stopped) return;
    this.notice?.hide();
    this.notice = new Notice(noticeBody(activeDocument, phrase, completed), 6500);
    this.notice.containerEl.addClass("cy-notice");
    this.notice.messageEl.addClass("cy-notice-body");
  }

  onunload() {
    this.stopped = true;
    this.timerModal?.close();
    this.offClock?.();
    this.clock?.close();
    window.clearTimeout(this.timer);
    for (const win of this.watched.keys()) this.unwatch(win);
    this.notice?.hide();
  }
}

class MomentsSettings extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.owner = plugin;
  }

  display() {
    const box = this.containerEl;
    box.empty();
    const plugin = this.owner;
    const prefs = plugin.settings;
    const set = (key, value) => {
      prefs[key] = value;
      return plugin.saveData(prefs);
    };
    new Setting(box).setName("When the vault opens")
      .setDesc("Show one message when this vault first comes into focus.")
      .addToggle((t) => t.setValue(prefs.startup).onChange((v) => set("startup", v)));
    new Setting(box).setName("When you return")
      .setDesc("How long to be away before a new message appears.")
      .addDropdown((d) =>
        d.addOptions(awayOptions).setValue(prefs.minutes)
          .onChange((v) => set("minutes", v))
      );
    const topics = { all: "All 60 sayings", english: "Original English messages" };
    groups.forEach((g, i) => {
      topics[String(i)] = g.zh + " · " + g.title;
    });
    new Setting(box).setName("Welcome messages").setDesc(
      "Choose a topic or rotate through the whole collection.",
    )
      .addDropdown((d) => d.addOptions(topics).setValue(prefs.group).onChange((v) => set("group", v)));
    new Setting(box).setName("Focus timer").setDesc(
      "Set a duration or schedule the next local start time.",
    )
      .addButton((b) => b.setButtonText("Open timer").onClick(() => plugin.openTimer()));
    new Setting(box).setName("Your own messages")
      .setDesc("One line per message. Custom lines replace the selected collection until cleared.")
      .addTextArea((t) => {
        t.inputEl.rows = 5;
        t.setPlaceholder("Start with one good sentence.")
          .setValue(prefs.custom).onChange((v) => set("custom", v));
      });
    new Setting(box).setName("Try a message")
      .addButton((b) => b.setButtonText("Show now").onClick(() => plugin.greet()));
    const support = node(box, "a", "", "Support Jinbang on Ko-fi");
    support.href = "https://ko-fi.com/alexandre42682";
    support.target = "_blank";
    support.rel = "noopener noreferrer";
  }
}

class BannerModal extends Modal {
  constructor(app, plugin) {
    super(app);
    this.owner = plugin;
  }
  onOpen() {
    this.modalEl.addClass("cy-modal");
    this.setTitle("金榜 · Jinbang Focus");
    const bar = this.contentEl.createDiv();
    const host = this.contentEl.createDiv();
    this.off = mountTimer(host, this.owner.clock, "Obsidian");
    const body = this.contentEl;
    const section = (title, opened = false) => {
      const box = node(body, "details", "cy-fold");
      box.open = opened;
      node(box, "summary", "", title);
      return node(box, "div", "cy-inside");
    };
    this.offYard = makeCourtyard(section("庭院 · Courtyard", true), this.owner.clock);
    this.offList = makeList(section("金榜 · Golden list"), this.owner.clock);
    const swap = mountYear(
      section("生肖 · Zodiac greetings"),
      currentSign(),
      (s) => this.owner.notify(s),
    );
    const key = "jinbang-focus:calendar";
    this.offDate = calendarBar(
      bar,
      () => this.owner.app.loadLocalStorage(key),
      (v) => this.owner.app.saveLocalStorage(key, v),
      (data) => swap(data.sign),
    );
  }
  onClose() {
    this.off?.();
    this.offDate?.();
    this.offList?.();
    this.offYard?.();
    this.contentEl.empty();
    this.owner.timerModal = null;
  }
}
module.exports = JinbangFocus;
