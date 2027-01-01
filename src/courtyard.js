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
  heading.title = "lǐ yú yuè lóng mén · The carp leaps through the Dragon Gate";
  const goalLabel = node(row2, "label", "cy-goal", "Daily goal ");
  const goal = node(goalLabel, "select", "");
  for (let i = 1; i <= 12; i++) node(goal, "option", "", i).value = String(i);
  goal.addEventListener("change", () => clock.setGoal(Number(goal.value)));
  const stage = node(box, "div", "cy-caption");
  const tier = node(box, "p", "cy-rankhint");
  const bambooRow = node(box, "div", "cy-rowinfo cy-bmrow");
  const bambooLabel = node(bambooRow, "div", "cy-zhtitle", "节节高升");
  bambooLabel.title = "jié jié gāo shēng · Rising step by step";
  bambooLabel.lang = "zh-Hans";
  const shoot = node(bambooRow, "div", "cy-bamboo");
  node(box, "div", "cy-caption", "jié jié gāo shēng · Rising step by step");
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
          ? "The carp has become a dragon!"
          : "The carp leaps through the Dragon Gate.");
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
