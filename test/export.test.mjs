// Export to Markdown: rowBlocks gives a record's feed blocks, in full for the export,
// bounded as the feed shows them for search.
// Run: node --test test/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const section = (name) => {
  const start = html.indexOf(`// ===== ${name} =====`);
  const end = html.indexOf(`// ===== end ${name} =====`);
  assert.ok(start >= 0 && end > start, `${name} section markers not found in index.html`);
  return html.slice(start, end);
};
const T = new Function(section("triage") + section("rules") + "\nreturn { buildIndex, rowBlocks, MAX_PROSE, MAX_SVC };")();

const asst = (...content) => ({ type: "assistant", message: { role: "assistant", content }, timestamp: "2026-04-21T10:00:00.000Z" });
const blocksOf = (r, opts) => T.rowBlocks(r, T.buildIndex([r]), opts);

test("rowBlocks without full matches the old search parts", () => {
  const rows = readFileSync(new URL("../demo.jsonl", import.meta.url), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
  const expected = JSON.parse(readFileSync(new URL("./fixtures/search-parts.json", import.meta.url), "utf8"));
  const idx = T.buildIndex(rows);
  const got = rows.map((r) => T.rowBlocks(r, idx).map(({ kind, text, human }) => ({ kind, text, human })));
  assert.deepEqual(got, expected);
});

test("full keeps prose past MAX_PROSE", () => {
  const r = asst({ type: "text", text: "a".repeat(25_000) });
  assert.ok(blocksOf(r)[0].text.length <= T.MAX_PROSE + 1, "bounded without full");
  assert.equal(blocksOf(r, { full: true })[0].text.length, 25_000);
});

test("full keeps tool result past MAX_SVC", () => {
  const r = { type: "user", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "x".repeat(8_000) }] } };
  const b = blocksOf(r, { full: true })[0];
  assert.equal(b.kind, "tool-result");
  assert.equal(b.body.length, 8_000);
  assert.ok(blocksOf(r)[0].text.length <= T.MAX_SVC);
});

test("full keeps Markdown source", () => {
  const r = asst({ type: "text", text: "**bold** and [x](http://e.x)" });
  const plain = () => "PLAIN";
  const f = blocksOf(r, { full: true, plain })[0];
  assert.ok(f.body.includes("**bold**"));
  assert.equal(f.md, true);
  assert.equal(blocksOf(r, { plain })[0].text, "PLAIN", "search still gets the plain text");
});

test("tool_use without describer splits summary and body", () => {
  const r = asst({ type: "tool_use", id: "t1", name: "Zzz", input: { a: 1 } });
  const b = blocksOf(r, { full: true })[0];
  assert.ok(b.summary.startsWith("🔧 Zzz"), b.summary);
  assert.equal(b.lang, "json");
  assert.equal(b.body, JSON.stringify({ a: 1 }));
  assert.equal(b.text, `${b.summary}\n${b.body}`);
});

test("a result with the CLI's patch is a diff block with its own heading", () => {
  const r = {
    type: "user",
    message: { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "File updated" }] },
    toolUseResult: { filePath: "/p/a.txt", structuredPatch: [{ oldStart: 1, oldLines: 1, newStart: 1, newLines: 1, lines: ["-old", "+new"] }] },
  };
  const b = blocksOf(r, { full: true })[0];
  assert.equal(b.lang, "diff");
  assert.equal(b.body, "@@ -1,1 +1,1 @@\n-old\n+new");
  assert.ok(b.summary.startsWith("📝 diff"), b.summary);
  assert.ok(b.text.endsWith("File updated"));
});
