// Release notes come in every UI language: the latest version in CHANGELOG.md has its
// translations in release-notes/, and the script puts them all into the notes.
// Run: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = new URL("../", import.meta.url);
const changelog = readFileSync(new URL("CHANGELOG.md", root), "utf8");
const version = changelog.match(/^## \[(\d+\.\d+\.\d+)\]/m)[1];
const LANGS = ["ru", "es", "fr", "zh", "ar"];
const UI_LABELS = new Set(["`hidden N`", "`? N new record types`", "`? new record type`", "`\"a phrase\"`", "`#7 → completed · subject`", "`🔎 tool loaded: WebFetch`"]);
// code spans, `x` and ``x with `ticks` inside``
const codeSpans = (t) => [...t.matchAll(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g)].map((m) => m[0]).filter((c) => !c.includes("\n"));
const bullets = (t) => (t.match(/^- /gm) ?? []).length;

test("the latest version has release notes in every UI language", () => {
  for (const l of LANGS) assert.ok(existsSync(new URL(`release-notes/v${version}/${l}.md`, root)), `release-notes/v${version}/${l}.md is missing`);
});

test("every translated release has the same items as the English it translates", () => {
  const dirs = readdirSync(new URL("release-notes/", root)).filter((d) => /^v\d+\.\d+\.\d+$/.test(d));
  assert.ok(dirs.length >= 1);
  for (const d of dirs) {
    const v = d.slice(1);
    // v0.1.0's notes were written by hand: release-notes/v0.1.0/en.md; the rest come from CHANGELOG.md
    const enFile = new URL(`release-notes/${d}/en.md`, root);
    let en;
    if (existsSync(enFile)) en = readFileSync(enFile, "utf8");
    else {
      const start = changelog.indexOf(`## [${v}]`);
      assert.ok(start >= 0, `${d}: no CHANGELOG section`);
      en = changelog.slice(start, changelog.indexOf("\n## [", start + 1));
    }
    for (const l of LANGS) {
      const f = new URL(`release-notes/${d}/${l}.md`, root);
      assert.ok(existsSync(f), `release-notes/${d}/${l}.md is missing`);
      const t = readFileSync(f, "utf8");
      assert.equal(bullets(t), bullets(en), `${d}/${l}: not the same items as the English`);
      // code stays as written; labels of the interface read as that language's interface shows them
      for (const c of codeSpans(en)) if (!UI_LABELS.has(c)) assert.ok(t.includes(c), `${d}/${l}: code ${c} lost in translation`);
    }
  }
});

test("the notes carry the English section and every translation, with no placeholder left", () => {
  const out = execFileSync(process.execPath, ["scripts/release-notes.mjs", `v${version}`], { cwd: root, encoding: "utf8" });
  for (const name of ["Русский", "Español", "Français", "中文", "العربية"]) assert.ok(out.includes(`<b>${name}</b>`), name);
  // one folded section per translation — a `<details>` mentioned in the notes' text is not a section
  assert.equal((out.match(/^<details[\s>]/gm) ?? []).length, LANGS.length);
  assert.doesNotMatch(out, /\{(asset|size|readme)\}/);
  assert.ok(out.includes(`claude-code-transcript-viewer-v${version}.html`));
  assert.ok(out.includes("blob/main/README.zh-CN.md"));
});

test("a missing translation stops the release", () => {
  const empty = mkdtempSync(join(tmpdir(), "notes-"));
  try {
    assert.throws(
      () => execFileSync(process.execPath, ["scripts/release-notes.mjs", `v${version}`], { cwd: root, stdio: "pipe", env: { ...process.env, RELEASE_NOTES_DIR: empty } }),
      (e) => new RegExp(`release-notes/v${version.replaceAll(".", "\\.")}/ru\\.md is missing`).test(String(e.stderr)),
    );
  } finally {
    rmdirSync(empty);
  }
});
