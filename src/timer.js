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
  incense.title = "一炷香 · yí zhù xiāng · The time it takes one stick of incense to burn";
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
  node(host, "div", "cy-scent", "一炷香 · yí zhù xiāng · One stick of incense");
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
    const word = phase === "complete"
      ? motto.finish
      : (!f ? motto.rest : phase === "running" || phase === "paused" ? motto.running : motto.start);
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
