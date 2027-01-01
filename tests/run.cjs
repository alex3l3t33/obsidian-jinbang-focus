"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm"),
  assert = require("node:assert/strict");
const root = path.join(__dirname, "..");
const files = ["calendar", "sayings", "clock", "timer", "courtyard", "golden-list", "plugin"];
const source = files.map((name) => fs.readFileSync(path.join(root, "src", name + ".js"), "utf8")).join(
  "",
);
assert.equal(source, fs.readFileSync(path.join(root, "main.js"), "utf8"), "Rebuild main.js");
const style = fs.readFileSync(path.join(root, "styles.css"), "utf8");
assert(!/url\(\s*["']?https?:/i.test(style));
assert.equal((style.match(/data:image\/webp;base64,/g) || []).length, 3);
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
assert.equal(manifest.id, "jinbang-focus");
assert.equal(manifest.version, require("../package.json").version);
assert.equal(require("../versions.json")[manifest.version], manifest.minAppVersion);
const lib = files.slice(0, -1).map((name) =>
  fs.readFileSync(path.join(root, "src", name + ".js"), "utf8")
).join("");
for (const test of ["clock", "calendar", "calendar-display", "timezones"]) {
  const code = fs.readFileSync(path.join(__dirname, test + ".test.cjs"), "utf8");
  const context = vm.createContext({ console, require, structuredClone, process });
  context.global = context;
  vm.runInContext(lib + "\n" + code, context, { filename: test + ".test.cjs" });
}
require("./lifecycle.test.cjs");
