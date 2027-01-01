"use strict";
const path = require("node:path");
const fs = require("node:fs");
const root = path.join(__dirname, "..");
const parts = ["calendar", "sayings", "clock", "timer", "courtyard", "golden-list", "plugin"];
const source = parts.map((name) => fs.readFileSync(path.join(root, "src", name + ".js"), "utf8")).join(
  "",
);
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
const releases = JSON.parse(fs.readFileSync(path.join(root, "versions.json"), "utf8"));
if (manifest.id !== "jinbang-focus" || releases[manifest.version] !== manifest.minAppVersion) {
  throw new Error("Please align manifest.json with versions.json.");
}
if (!source.startsWith('"use strict"') || !source.includes("module.exports = JinbangFocus;")) {
  throw new Error("Missing code in the plugin entry point.");
}
fs.writeFileSync(path.join(root, "main.js"), source);
console.log("Built Jinbang Focus " + manifest.version);
