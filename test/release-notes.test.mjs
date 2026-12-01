// Release notes come in every UI language: the latest version in CHANGELOG.md has its
// translations in release-notes/, and the script puts them all into the notes.
// Run: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const root = new URL("../", import.meta.url);
const changelog = readFileSync(new URL("CHANGELOG.md", root), "utf8");
const version = changelog.match(/^## \[(\d+\.\d+\.\d+)\]/m)[1];
const LANGS = ["ru", "es", "fr", "zh", "ar"];
const bullets = (t) => (t.match(/^- /gm) ?? []).length;

test("the latest version has release notes in every UI language, item for item", () => {
  const start = changelog.indexOf(`## [${version}]`);
  const en = changelog.slice(start, changelog.indexOf("\n## [", start + 1));
  for (const l of LANGS) {
    const f = new URL(`release-notes/v${version}/${l}.md`, root);
    assert.ok(existsSync(f), `release-notes/v${version}/${l}.md is missing`);
    assert.equal(bullets(readFileSync(f, "utf8")), bullets(en), `${l}: not the same items as CHANGELOG.md`);
  }
});

test("the notes carry the English section and every translation, with no placeholder left", () => {
  const out = execFileSync(process.execPath, ["scripts/release-notes.mjs", `v${version}`], { cwd: root, encoding: "utf8" });
  for (const name of ["Русский", "Español", "Français", "中文", "العربية"]) assert.ok(out.includes(`<b>${name}</b>`), name);
  assert.equal((out.match(/<details/g) ?? []).length, LANGS.length);
  assert.doesNotMatch(out, /\{(asset|size|readme)\}/);
  assert.ok(out.includes(`claude-code-chat-viewer-v${version}.html`));
  assert.ok(out.includes("blob/main/README.zh-CN.md"));
});

test("a missing translation stops the release", () => {
  // v0.1.4 is in CHANGELOG.md but was released before translated notes
  assert.throws(
    () => execFileSync(process.execPath, ["scripts/release-notes.mjs", "v0.1.4"], { cwd: root, stdio: "pipe" }),
    (e) => /release-notes\/v0\.1\.4\/ru\.md is missing/.test(String(e.stderr)),
  );
});
