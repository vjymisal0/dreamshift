// The desktop app's menu (electron/main.cjs) sends command ids to the page: each one must do something there.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");
const main = read("../electron/main.cjs");
const app = read("./App.tsx");

test("every desktop menu item has a command in the app", () => {
  const ids = [...main.matchAll(/item\((?:'[^']*'|"[^"]*"), '([\w-]+)'/g)].map((m) => m[1]);
  assert.ok(ids.length > 20, "menu items found");
  const has = (id: string) =>
    new RegExp(`(id: |id === )["']${id}["']`).test(app) || (id.startsWith("tab-") && app.includes("id: `tab-${t.id}`"));
  assert.deepEqual(ids.filter((id) => !has(id)), []);
  // Without the Working tab its command is not in the list, so the menu goes through switchTab, as G W does.
  assert.match(app, /id === "tab-working"/);
});
