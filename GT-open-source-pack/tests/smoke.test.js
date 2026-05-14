const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(root, "script.js"), "utf8");

assert(html.includes("data-timezone-grid"), "index.html should include the timezone grid container");
assert(html.includes("script.js"), "index.html should load script.js");
assert(css.includes(".timezone-grid"), "styles.css should include timezone grid styles");
assert(js.includes("TIME_ZONES"), "script.js should define TIME_ZONES");
assert(js.includes("Intl.DateTimeFormat"), "script.js should use native Intl.DateTimeFormat");

const timezoneMatches = js.match(/zone:/g) || [];
assert(timezoneMatches.length >= 12, "script.js should include at least 12 time zones");

console.log("Smoke tests passed.");
