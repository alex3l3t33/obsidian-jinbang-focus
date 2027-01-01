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
