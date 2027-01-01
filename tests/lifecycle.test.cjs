const assert = require("node:assert/strict");
const fs = require("node:fs");
let ms = new Date(2027, 1, 5, 23, 54, 0).getTime(), work, interval, focused = true;
const log = [], events = {}, stored = new Map(), commands = [];
class FakeDate extends Date {
  constructor(...a) {
    super(...(a.length ? a : [ms]));
  }
  static now() {
    return ms;
  }
}
const doc = {
  hidden: false,
  hasFocus: () => focused,
  addEventListener(e, fn) {
    events[e] = fn;
  },
  removeEventListener() {},
  createElementNS(namespaceURI, tag) {
    return { ...el(tag), namespaceURI };
  },
  createElement(tag) {
    return el(tag);
  },
  createDocumentFragment() {
    return el("fragment");
  },
};
function el(tag) {
  let e = {
    tag,
    get value() {
      return this._value ?? this.children[0]?.value ?? "";
    },
    set value(v) {
      this._value = v;
    },
    ownerDocument: doc,
    children: [],
    classList: { add() {}, toggle() {} },
    style: { setProperty() {} },
    appendChild(o) {
      this.children.push(o);
    },
    append(o) {
      this.children.push(o);
    },
    replaceChildren(...args) {
      this.children = args;
    },
    addEventListener() {},
    setAttribute() {},
    addClass() {},
    empty() {
      this.children = [];
    },
    createDiv() {
      let d = el("div");
      this.children.push(d);
      return d;
    },
  };
  return e;
}
let sound = 0;
class AudioContext {
  constructor() {
    this.state = "running";
    this.currentTime = 1;
  }
  createOscillator() {
    return {
      frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
      connect() {},
      start() {
        sound++;
      },
      stop() {},
    };
  }
  createGain() {
    return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} };
  }
  close() {
    return Promise.resolve();
  }
}
const win = {
  AudioContext,
  document: doc,
  clearInterval() {},
  clearTimeout() {
    work = null;
  },
  setTimeout(fn) {
    work = fn;
    return 5;
  },
  setInterval(fn) {
    interval = fn;
    return 4;
  },
  addEventListener(e, fn) {
    events[e] = fn;
  },
  removeEventListener() {},
};
doc.defaultView = win;
class Notice {
  constructor(f, m) {
    assert.equal(m, 6500);
    this.messageEl = el("div");
    this.containerEl = el("div");
    log.push(
      f.children[0].children.flatMap((a) => [a.textContent, ...a.children.map((c) => c.textContent)])
        .filter(Boolean).join(" "),
    );
  }
  hide() {}
}
class Plugin {
  constructor() {
    this.app = {
      workspace: { onLayoutReady: (f) => f(), rootSplit: { win }, iterateAllLeaves() {}, on() {} },
      loadLocalStorage: (k) => stored.get(k),
      saveLocalStorage: (k, v) => stored.set(k, structuredClone(v)),
    };
  }
  async loadData() {
    return {};
  }
  addCommand(c) {
    commands.push(c);
  }
  addSettingTab() {}
  registerDomEvent() {}
  registerEvent() {}
  registerInterval() {}
  addRibbonIcon() {}
  addStatusBarItem() {
    return el("status");
  }
}
const O = {
    Plugin,
    PluginSettingTab: class {},
    Notice,
    Setting: class {},
    Modal: class {
      constructor(a) {
        this.app = a;
        this.modalEl = el("modal");
        this.contentEl = el("content");
      }
      setTitle(t) {
        this.title = t;
      }
      open() {
        this.onOpen();
      }
      close() {
        this.onClose();
      }
    },
  },
  testModule = {};
new Function(
  "require",
  "module",
  "window",
  "document",
  "activeDocument",
  "Date",
  fs.readFileSync(require("node:path").join(__dirname, "..", "main.js"), "utf8"),
)(
  (k) => {
    assert.equal(k, "obsidian");
    return O;
  },
  testModule,
  win,
  doc,
  doc,
  FakeDate,
);
(async () => {
  let p = new testModule.exports();
  await p.onload();
  work();
  const evs = { ...events }, clk = interval;
  commands.find((c) => c.id === "open-focus-banner").callback();
  assert.equal(p.timerModal.title, "金榜 · Jinbang Focus");
  const text = (n) => [n.textContent, ...n.children.flatMap((x) => text(x))].filter(Boolean).join(" ");
  let content = text(p.timerModal.contentEl);
  assert(content.includes("The time it takes an incense stick to burn."));
  assert(content.includes("Take the lead."));
  assert(
    content.includes("25:00") && content.includes("一马当先") && content.includes("Courtyard") &&
      content.includes("Golden list") && content.includes("Zodiac greetings") &&
      content.includes("马到成功"),
  );
  p.timerModal.close();
  assert.equal(p.timerModal, null);
  interval = clk;
  Object.assign(events, evs);
  assert.match(log[0], /马到成功.*May success come swiftly!/);
  assert.equal(commands.length, 3);
  focused = false;
  events.blur();
  ms += 299000;
  focused = true;
  events.focus();
  work();
  assert.equal(log.length, 1);
  focused = false;
  events.blur();
  ms += 301000;
  focused = true;
  events.focus();
  work();
  assert.match(log.at(-1), /三羊开泰/);
  assert.equal(log.length, 2);
  commands.find((c) => c.id === "daily-effort").callback();
  assert.match(log.at(-1), /水滴石穿/);
  p.clock.configure("focus", 1);
  p.clock.start();
  ms += 60000;
  interval();
  assert.equal(sound, 6);
  assert.match(log.at(-1), /马到成功.*Swift success!/);
  assert.equal(p.clock.state().count, 1);
  p.clock.sound();
  p.clock.start();
  ms += 60000;
  interval();
  assert.equal(sound, 6);
  p.clock.configure("break", 1);
  p.clock.start();
  ms += 60000;
  interval();
  assert.match(log.at(-1), /整装待发.*Ready to go again/);
  assert.equal(p.clock.state().count, 2);
  p.settings.custom = "One step.";
  p.greet();
  assert.equal(log.at(-1), "One step.");
  p.onunload();
  p.greet();
  assert.equal(log.length, 7);
  console.log(
    "PASS isolated plugin lifecycle with mocked APIs, 5 min away, seasonal message, daily effort, focus reward, chime on/off, custom greeting and unload",
    log,
  );
})();
