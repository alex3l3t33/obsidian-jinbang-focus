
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
        if (state.mode === "focus") this.notify(motto.finish, true);
        else this.notify({ han: "整装待发", py: "zhěng zhuāng dài fā", en: "Ready for the next step." });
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
