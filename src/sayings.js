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
