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
