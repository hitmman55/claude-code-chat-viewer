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
const T = new Function(
  section("triage") +
    section("rules") +
    section("export") +
    "\nreturn { FILTERS, FILTER_CLASSES, diffSummary, buildIndex, rowBlocks, MAX_PROSE, MAX_SVC, mdFence, mdCode, defuseProse, escSummary, sessionTitle, exportMeta, exportMarkdown, exportFileName, SECRET_PATTERNS, findSecrets, redactSecrets, estimateTokens };",
)();

const asst = (...content) => ({ type: "assistant", message: { role: "assistant", content }, timestamp: "2026-04-21T10:00:00.000Z" });
const blocksOf = (r, opts) => T.rowBlocks(r, T.buildIndex([r]), opts);
const demoRows = readFileSync(new URL("../demo.jsonl", import.meta.url), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));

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
  assert.equal(blocksOf(r, { full: true })[0].body.length, 25_000);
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
  assert.equal(blocksOf(r)[0].text, `${b.summary}\n${b.body}`, "search reads summary and body");
});

test("full blocks carry no search text (the export does not read it)", () => {
  const rows = [...demoRows];
  const idx = T.buildIndex(rows);
  for (const r of rows) for (const b of T.rowBlocks(r, idx, { full: true })) assert.equal(b.text, undefined, b.kind);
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
  assert.ok(blocksOf(r)[0].text.endsWith("File updated"), "search still reads the result text");
});

// ---- Markdown builder ----
const ALL = { thinking: true, tools: true, results: true, system: true, hooks: true, ui: true, reader: false };
const tr = {
  expProject: "PROJECT", expBranch: "BRANCH", expDates: "DATES", expSession: "SESSION", expResume: "RESUME", expIncluded: "INCLUDED",
  expCount: (n, m) => `COUNT ${n}/${m}`,
  expLost: (bad, dups, api) => `LOST bad=${bad} dups=${dups} api=${api}`,
  expYou: "YOU",
  expFailed: "FAILED RECORD",
  expFailedN: (n) => `FAILED ${n}`,
  filter: { thinking: "Thinking", tools: "Tools", results: "Results", system: "System", hooks: "Hooks", ui: "UI" },
  readerMode: "Reader mode",
};
const build = (rows, filters = ALL, metaOver = {}, version = "9.9.9", opts) => {
  const idx = T.buildIndex(rows);
  const meta = { ...T.exportMeta(rows, null, "chat.jsonl"), ...metaOver };
  return T.exportMarkdown(rows, idx, filters, meta, tr, version, opts);
};
const mk = (...args) => build(...args).md;
const counts = (rows, f) => {
  const { n, m } = build(rows, f);
  return { n, m };
};
const pad = (n) => String(n).padStart(2, "0");
const localStamp = (ts) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
const localDate = (ts) => localStamp(ts).slice(0, 10);

test("mdFence outruns backticks in content", () => {
  assert.ok(T.mdFence("a ```` b").startsWith("`````\n"));
  assert.ok(T.mdFence("x").startsWith("```\n"));
  assert.equal(T.mdFence("x", "json"), "```json\nx\n```");
  assert.ok(T.mdFence("a ```` b").endsWith("\n`````"));
});

test("defuseProse closes an unpaired fence", () => {
  const out = T.defuseProse("text\n```js\ncode");
  assert.ok(out.endsWith("\n```"), out);
  assert.equal(T.defuseProse("text\n```js\ncode\n```"), "text\n```js\ncode\n```");
  assert.ok(T.defuseProse("a\n````\nb\n```\nc").endsWith("\n````"), "a shorter fence does not close a longer one");
});

test("defuseProse escapes frame-breaking tags outside code only", () => {
  assert.equal(T.defuseProse("</details> <!-- x"), "&lt;/details> &lt;!-- x");
  assert.equal(T.defuseProse("<DETAILS open> <Summary>x</SUMMARY>"), "&lt;DETAILS open> &lt;Summary>x&lt;/SUMMARY>");
  const code = "```\n</details> <!-- x\n```";
  assert.equal(T.defuseProse(code), code);
  assert.equal(T.defuseProse("<b>ok</b>"), "<b>ok</b>");
  assert.equal(T.defuseProse("```\n<details>\n```\n<details>"), "```\n<details>\n```\n&lt;details>");
});

test("escSummary", () => {
  assert.equal(T.escSummary("a<b>&\nc"), "a&lt;b&gt;&amp; c");
  assert.equal(T.escSummary("a\rb"), "a b", "a lone CR is a line ending too");
  assert.equal(T.escSummary("a \r\n\n b"), "a b");
  assert.equal(T.escSummary("  lead"), "  lead");
});

test("escSummary is linear on a long run of spaces", () => {
  const s = "a" + " ".repeat(200_000) + "b";
  const t0 = performance.now();
  assert.equal(T.escSummary(s), s);
  assert.equal(T.escSummary(s + "\nc"), s + " c");
  assert.ok(performance.now() - t0 < 1000, `${Math.round(performance.now() - t0)} ms`);
});

test("defuseProse defuses HTML blocks that run to their closing tag", () => {
  for (const [src, out] of [
    ["<?php echo 1;\nwhy", "&lt;?php echo 1;\nwhy"],
    ["<![CDATA[ x", "&lt;![CDATA[ x"],
    ["<!DOCTYPE html>", "&lt;!DOCTYPE html>"],
    ["<script>\nalert(1)", "&lt;script>\nalert(1)"],
    ["<script src=x>", "&lt;script src=x>"],
    ["<SCRIPT", "&lt;SCRIPT"],
    ["   <pre>\nfoo", "   &lt;pre>\nfoo"],
    ["<style>\nbody{}", "&lt;style>\nbody{}"],
    ["<textarea>", "&lt;textarea>"],
    ["text\n<pre>", "text\n&lt;pre>"],
  ])
    assert.equal(T.defuseProse(src), out, src);
  for (const src of ["<b>ok</b>", "<scripts>", "<presentation>", "    <script>", "a <script> mid-line", "<!-x", "```\n<?php\n```"])
    assert.equal(T.defuseProse(src), src, src);
});

test("defuseProse treats a lone CR as a line ending", () => {
  const out = T.defuseProse("intro\r```js\rcode");
  assert.ok(out.endsWith("\n```"), JSON.stringify(out));
  assert.equal(T.defuseProse("a\r<details>"), "a\r&lt;details>");
  assert.equal(T.defuseProse("```\r<details>\r```\r<details>"), "```\r<details>\r```\r&lt;details>");
});

test("defuseProse leaves inline code spans alone", () => {
  assert.equal(T.defuseProse("use `</details>` here"), "use `</details>` here");
  assert.equal(T.defuseProse("``a</details>`` and </details>"), "``a</details>`` and &lt;/details>");
  assert.equal(T.defuseProse("` </details>"), "` &lt;/details>", "an unclosed backtick is not a code span");
  assert.equal(T.defuseProse("`` `</summary>` `` <summary>"), "`` `</summary>` `` &lt;summary>");
  assert.equal(T.defuseProse("``x` </details>"), "``x` &lt;/details>", "runs of different length do not pair");
  assert.equal(T.defuseProse("<details> `a`"), "&lt;details> `a`");
});

test("defuseProse is linear on a long line of unpaired backtick runs", () => {
  let line = "";
  for (let k = 1; k <= 3000; k++) line += "`".repeat(k) + " <!-- "; // no two runs of one length: none pairs
  const t0 = performance.now();
  const out = T.defuseProse(line);
  assert.ok(!out.includes("<!--"));
  assert.ok(performance.now() - t0 < 1000, `${Math.round(performance.now() - t0)} ms`);
});

test("fences and code spans survive 200k backtick runs", () => {
  const s = "`a ".repeat(200_000);
  assert.ok(T.mdFence(s).startsWith("```\n"), "longest run 1 -> fence of 3");
  assert.ok(T.mdFence(s + "````").startsWith("`````\n"));
  assert.ok(T.mdCode("`a".repeat(200_000)).startsWith("`` `a"));
  assert.equal(T.mdCode("a```b"), "```` a```b ````");
  assert.equal(T.mdCode("ab"), "`ab`");
});

test("a timestamp that is not a string does not break the export", () => {
  const rows = [
    { type: "user", message: { role: "user", content: "hello" }, timestamp: { toString: 1 } },
    asst({ type: "text", text: "after" }),
  ];
  const text = mk(rows);
  assert.ok(text.includes("hello") && text.includes("after"), text);
});

test("sessionTitle prefers the last customTitle, then the last aiTitle", () => {
  assert.equal(T.sessionTitle([{ aiTitle: "A1" }, { customTitle: "C1" }, { aiTitle: "A2" }, { customTitle: "C2" }]), "C2");
  assert.equal(T.sessionTitle([{ aiTitle: "A1" }, { aiTitle: "A2" }]), "A2");
  assert.equal(T.sessionTitle([{ type: "user" }]), null);
});

test("full export of demo has n === m and every record with blocks", () => {
  const idx = T.buildIndex(demoRows);
  const { n, m } = counts(demoRows, ALL);
  assert.equal(n, m);
  const withBlocks = demoRows.filter((r) => T.rowBlocks(r, idx, { full: true }).length).length;
  assert.equal(m, withBlocks);
  assert.ok(m > 0);
  const md = mk(demoRows);
  assert.ok(md.includes("### 👤 YOU · "));
  assert.ok(md.includes("### 🤖 Claude · "));
  assert.ok(md.includes(`COUNT ${n}/${m}`));
  assert.ok(md.includes("claude-code-transcript-viewer v9.9.9"));
});

test("reader mode keeps only dialogue and dividers", () => {
  const rows = [
    { type: "user", message: { role: "user", content: "hello" }, timestamp: "2026-04-21T10:00:00.000Z" },
    asst({ type: "thinking", thinking: "hmm" }, { type: "tool_use", id: "t1", name: "Zzz", input: {} }, { type: "text", text: "answer" }),
    { type: "system", subtype: "compact_boundary", compactMetadata: { trigger: "auto", preTokens: 1000 }, timestamp: "2026-04-21T10:05:00.000Z" },
  ];
  const md = mk(rows, { ...ALL, reader: true });
  assert.ok(!md.includes("<details>"));
  assert.ok(md.includes("### 👤") && md.includes("### 🤖"));
  assert.ok(md.includes("answer") && !md.includes("hmm"));
  const body = md.slice(md.indexOf("\n---\n") + 5);
  assert.ok(/^---$/m.test(body), "a divider line in the body");
  assert.ok(/^\*.*compact.*\*$/m.test(body), "divider text in italics");
  const more = [...rows, asst({ type: "thinking", thinking: "only thoughts" })];
  const { n, m } = counts(more, { ...ALL, reader: true });
  assert.ok(n < m, "a record with no dialogue is not counted in reader mode");
});

test("filters drop kinds", () => {
  const withTools = mk(demoRows);
  assert.ok(/<summary>🖥️ Shell/.test(withTools), "demo has tool summaries");
  const f = { ...ALL, tools: false };
  const md = mk(demoRows, f);
  assert.ok(!/<summary>🖥️|<summary>📖/.test(md));
  const { n, m } = counts(demoRows, f);
  assert.ok(n < m);
  assert.ok(md.includes("INCLUDED: Thinking, Results, System, Hooks, UI"));
  assert.ok(mk(demoRows, { ...ALL, reader: true }).includes("INCLUDED: Reader mode"));
});

test("text is not truncated", () => {
  const long = "word ".repeat(5000);
  const md = mk([asst({ type: "text", text: long })]);
  assert.ok(md.includes(long));
});

test("a block with a body but no summary is labelled by its kind; summary and fenced body", () => {
  const rows = [
    asst({ type: "tool_use", id: "t1", name: "Zzz", input: { a: "```" } }),
    { type: "user", message: { role: "user", content: [{ type: "tool_result", tool_use_id: "t1", content: "out\n```x" }] } },
    asst({ type: "thinking", thinking: "plan </details> here" }),
  ];
  const md = mk(rows);
  assert.ok(md.includes("<summary>🔧 Zzz"), md);
  assert.ok(md.includes("<summary>Results</summary>"), md);
  assert.ok(md.includes("````\nout\n```x\n````"), "result fenced longer than its content");
  assert.ok(md.includes('```json\n{"a":"```"}\n````') || md.includes('````json\n{"a":"```"}\n````'), md);
  assert.ok(md.includes("<summary>Thinking</summary>\n\nplan &lt;/details> here\n\n</details>"), md);
});

test("a prose block cannot break the frame", () => {
  const md = mk([asst({ type: "text", text: "see </details> and <!--\n```js\nopen" })]);
  assert.ok(!md.includes("</details>"));
  assert.ok(md.trimEnd().includes("&lt;/details>"));
  assert.ok(md.trimEnd().endsWith("```"), "the open fence is closed");
});

test("header omits missing fields", () => {
  const rows = [{ type: "assistant", message: { content: [{ type: "text", text: "hi" }] } }];
  const md = mk(rows);
  for (const k of ["PROJECT", "SESSION", "RESUME", "DATES", "BRANCH"]) assert.ok(!md.includes(k + ":"), k);
  assert.ok(md.startsWith("# chat.jsonl\n"));
  assert.ok(md.includes("### 🤖 Claude\n") || md.includes("### 🤖 Claude\r"), "no time → no dot");
});

test("header shows what the file knows", () => {
  const rows = [
    { type: "custom-title", customTitle: "My <talk>" },
    { type: "user", message: { role: "user", content: "hello" }, sessionId: "abc-1", cwd: "/p/x", gitBranch: "feat/x", timestamp: "2026-04-21T10:00:00.000Z" },
    { ...asst({ type: "text", text: "hi" }), timestamp: "2026-04-21T11:30:00.000Z" },
  ];
  const md = mk(rows);
  assert.ok(md.startsWith("# My &lt;talk&gt;\n"), md);
  assert.ok(md.includes("- PROJECT: `/p/x` · BRANCH: `feat/x`"));
  assert.ok(md.includes("- SESSION: `abc-1`"));
  assert.ok(md.includes("- RESUME: `cd '/p/x' && claude --resume abc-1`"));
  const off = -new Date("2026-04-21T10:00:00.000Z").getTimezoneOffset();
  const tz = `UTC${off < 0 ? "-" : "+"}${pad(Math.floor(Math.abs(off) / 60))}:${pad(Math.abs(off) % 60)}`;
  assert.ok(md.includes(`- DATES: ${localStamp("2026-04-21T10:00:00.000Z")} → ${localStamp("2026-04-21T11:30:00.000Z")} (${tz})`), md);
  assert.ok(md.includes(`### 👤 YOU · ${localStamp("2026-04-21T10:00:00.000Z")}\nhello`));
  const m = T.exportMeta(rows, { bad: 1, dups: 2, apiReq: 3 }, "f.jsonl");
  assert.deepEqual([m.title, m.fname, m.cwd, m.branch, m.sessionId, m.bad, m.dups, m.apiReq], ["My <talk>", "f.jsonl", "/p/x", "feat/x", "abc-1", 1, 2, 3]);
});

test("a path with backticks stays inside its code span", () => {
  const md = mk([{ type: "user", message: { role: "user", content: "x" }, cwd: "/p/a`b", sessionId: "s1" }]);
  assert.ok(md.includes("- PROJECT: `` /p/a`b ``"), md);
});

test("lost-on-read line only when non-zero", () => {
  assert.ok(mk(demoRows, ALL, { bad: 2 }).includes("LOST bad=2 dups=0 api=0"));
  assert.ok(!mk(demoRows, ALL, { bad: 0, dups: 0, apiReq: 0 }).includes("LOST"));
});

test("exportFileName", () => {
  assert.equal(T.exportFileName({ firstTs: "2026-12-02T05:00:00Z", title: "Экспорт: v2 / тест" }), `${localDate("2026-12-02T05:00:00Z")}-v2.md`);
  assert.equal(T.exportFileName({ firstTs: "2026-12-02T05:00:00Z", sessionId: "abc-1" }), `${localDate("2026-12-02T05:00:00Z")}-session-abc-1.md`);
  assert.equal(T.exportFileName({ fname: "chat.final.jsonl" }), "chat-final.md");
  assert.equal(T.exportFileName({ title: "Привет" }), "session.md");
  assert.equal(T.exportFileName({ title: "Привет", sessionId: "abc-1" }), "session-abc-1.md", "an empty slug falls to the session id");
  assert.equal(T.exportFileName({ title: "تصدير الجلسة", sessionId: "abc-1", fname: "f.jsonl" }), "session-abc-1.md");
  assert.equal(T.exportFileName({ title: "!!!???", fname: "chat.final.jsonl" }), "chat-final.md", "then the open file's name");
  assert.equal(T.exportFileName({}), "session.md");
  const long = T.exportFileName({ title: "a".repeat(200) });
  assert.equal(long, "a".repeat(80) + ".md");
});

test("a title with a key never names the file", () => {
  const d = localDate("2026-12-02T05:00:00Z");
  for (const title of ["sk-ant-api03-" + X(30), `Fix ghp_${X(34)} leak`, `token=${X(14)}`]) {
    assert.equal(T.exportFileName({ firstTs: "2026-12-02T05:00:00Z", title, sessionId: "abc-123" }), `${d}-session-abc-123.md`, title);
    assert.equal(T.exportFileName({ title, fname: "chat.jsonl" }), "chat.md", title);
  }
});

test("counts are records, not blocks", () => {
  const multi = asst({ type: "thinking", thinking: "hmm" }, { type: "tool_use", id: "t1", name: "Zzz", input: {} }, { type: "text", text: "answer" });
  const toolOnly = asst({ type: "tool_use", id: "t2", name: "Zzz", input: {} });
  const count = counts;
  assert.deepEqual(count([multi], ALL), { n: 1, m: 1 });
  assert.deepEqual(count([multi], { ...ALL, tools: false }), { n: 1, m: 1 });
  assert.deepEqual(count([multi, toolOnly], { ...ALL, tools: false }), { n: 1, m: 2 });
  assert.deepEqual(count([multi, toolOnly], ALL), { n: 2, m: 2 });
});

test("defuseProse reads CRLF fences", () => {
  const open = T.defuseProse("a\r\n```js\r\ncode\r\n<details>");
  assert.ok(open.endsWith("\r\n```"), JSON.stringify(open));
  assert.ok(open.includes("\r\n<details>"), "inside the CRLF fence it is untouched");
  const closed = "a\r\n```\r\n<!-- x\r\n```\r\n<details>";
  assert.equal(T.defuseProse(closed), "a\r\n```\r\n<!-- x\r\n```\r\n&lt;details>");
});

const X = (n) => "x".repeat(n);
const FAKE_KEY = "sk-ant-" + X(30);

test("known formats are found", () => {
  const samples = [
    "sk-ant-" + X(30),
    "sk-" + X(30),
    "ghp_" + X(34),
    "github_pat_" + X(40),
    "AKIA" + "X".repeat(16),
    "xoxb-" + X(15),
    "-----BEGIN RSA PRIVATE KEY-----",
    "eyJ" + X(12) + "." + X(12) + "." + X(12),
    "Authorization: Bearer " + X(30),
    "password = " + X(14),
    "API_KEY: '" + X(14) + "'",
  ];
  for (const [i, sample] of samples.entries()) {
    const text = `line one\nline two\n${"pad ".repeat(i)}${sample}\nlast`;
    const hits = T.findSecrets(text);
    assert.equal(hits.length, 1, `sample ${i}: ${sample} -> ${JSON.stringify(hits)}`);
    assert.equal(hits[0].line, 3, `sample ${i}`);
  }
  assert.equal(T.SECRET_PATTERNS.length, 9);
  assert.ok(T.SECRET_PATTERNS.every((re) => re.global));
});

test("key at line start, line end and inside escaped JSON", () => {
  const key = FAKE_KEY;
  assert.equal(T.findSecrets(`${key} tail`).length, 1);
  assert.equal(T.findSecrets(`head ${key}`).length, 1);
  const json = JSON.stringify({ cmd: "export K=" + key + "\nnext" });
  assert.ok(json.includes("\\n"), "newline is escaped");
  assert.equal(T.findSecrets(json).length, 1);
});

test("sample is masked", () => {
  const [h] = T.findSecrets("a " + FAKE_KEY);
  assert.ok(h.sample.length <= 7, h.sample);
  assert.equal(h.sample, "sk-ant…");
  assert.ok(!h.sample.includes(X(5)));
});

test("overlapping matches from different patterns are one hit", () => {
  const text = "token=" + FAKE_KEY + " and " + FAKE_KEY;
  const hits = T.findSecrets(text);
  assert.equal(hits.length, 2);
  const out = T.redactSecrets(text, "[R]");
  assert.equal(out, "[R] and [R]");
  assert.deepEqual(T.findSecrets(out), []);
});

test("redact replaces every match", () => {
  const text = `a ${FAKE_KEY}\nb ghp_${X(34)}\npassword: ${X(15)}\nc AKIA${"X".repeat(16)}`;
  const n = T.findSecrets(text).length;
  assert.equal(n, 4);
  const out = T.redactSecrets(text, "[R]");
  assert.deepEqual(T.findSecrets(out), []);
  assert.equal(out.split("[R]").length - 1, n);
  assert.ok(!out.includes(X(10)));
});

test("repeated calls do not leak regex state", () => {
  const text = "x " + FAKE_KEY;
  for (let i = 0; i < 3; i++) assert.equal(T.findSecrets(text).length, 1);
  assert.equal(T.redactSecrets(text, "[R]"), "x [R]");
  assert.equal(T.redactSecrets(text, "[R]"), "x [R]");
  assert.ok(T.SECRET_PATTERNS.every((re) => re.lastIndex === 0));
});

test("plain prose has no hits", () => {
  const prose = "JSONL Viewer opens a Claude Code session file in the browser.\nNothing is uploaded: the token budget, the secret sauce and a password policy are just words here.\nSee https://example.com/a/b?c=d for details; sk-learn and task-1 are fine.";
  assert.deepEqual(T.findSecrets(prose), []);
  assert.equal(T.redactSecrets(prose, "[R]"), prose);
});

test("estimateTokens", () => {
  assert.equal(T.estimateTokens("a".repeat(400)), 100);
  assert.equal(T.estimateTokens("я".repeat(160)), 100);
  assert.equal(T.estimateTokens(""), 0);
  assert.equal(T.estimateTokens("abc"), 1);
});

test("JSON form of a password is found, plain and escaped", () => {
  const val = X(16);
  const plain = JSON.stringify({ password: val });
  const escaped = JSON.stringify({ cmd: JSON.stringify({ api_key: val, note: "ok" }) });
  assert.ok(plain.includes('"password":"'), plain);
  assert.ok(escaped.includes('\\"api_key\\":\\"'), escaped);
  for (const text of [plain, escaped, `{"password": "${val}"}`, `password = '${val}'`]) {
    assert.equal(T.findSecrets(text).length, 1, text);
    const out = T.redactSecrets(text, "[R]");
    assert.ok(!out.includes(X(5)), out);
    assert.deepEqual(T.findSecrets(out), []);
  }
});

test("no pattern is super-linear on a long run without terminator", () => {
  const MB = 1_000_000;
  const inputs = {
    "eyJ repeated": "eyJ".repeat(40_000),
    "eyJ run": "eyJ" + "a".repeat(MB),
    "eyJ then one dot": "eyJ" + "a".repeat(20) + "." + "a".repeat(MB),
    "sk-ant run": "sk-ant-" + "a".repeat(MB),
    "sk- repeated": "sk-".repeat(MB / 3),
    "ghp_ repeated": "ghp_".repeat(MB / 4),
    "github_pat_ repeated": "github_pat_".repeat(MB / 11),
    "AKIA repeated": "AKIA".repeat(MB / 4),
    "xoxb- repeated": "xoxb-".repeat(MB / 5),
    "BEGIN repeated": "-----BEGIN ".repeat(MB / 11),
    "BEGIN then letters": "-----BEGIN " + "A ".repeat(MB / 2),
    "Bearer repeated": "Bearer ".repeat(MB / 7),
    "Bearer run": "Bearer " + "a".repeat(MB),
    "password repeated": "password=".repeat(MB / 9),
    "password then spaces": "password" + " ".repeat(MB),
    "password then quotes": "password" + '"'.repeat(MB),
    "password then backslashes": "password" + "\\".repeat(MB),
    "password: then quotes": "password:" + '"'.repeat(MB),
    "token repeated": "token ".repeat(MB / 6),
  };
  for (const [name, text] of Object.entries(inputs)) {
    let t0 = performance.now();
    T.findSecrets(text);
    const found = performance.now() - t0;
    t0 = performance.now();
    T.redactSecrets(text, "[R]");
    const redacted = performance.now() - t0;
    assert.ok(found < 1000 && redacted < 1000, `${name}: find ${Math.round(found)} ms, redact ${Math.round(redacted)} ms`);
  }
});

test("a JWT is not matched from the middle of a base64 word", () => {
  const jwt = "eyJ" + X(12) + "." + X(12) + "." + X(12);
  assert.equal(T.findSecrets("a " + jwt).length, 1);
  assert.equal(T.findSecrets("Xx" + jwt).length, 0);
});

test("a backslash inside or after the value does not leak it", () => {
  for (const text of ["password=abc\\def1234567890", "password=abcdefghijklmnop\\qrs"]) {
    assert.equal(T.findSecrets(text).length, 1, text);
    assert.equal(T.redactSecrets(text, "[R]"), "[R]", text);
  }
});

// ---- Secret shapes, final review wave ----
const PEM_BODY = ["MIIE" + X(60), X(64), "QWE" + X(20) + "=="];
const pemOf = (nl, end = true, kind = "RSA ") =>
  `-----BEGIN ${kind}PRIVATE KEY-----${nl}${PEM_BODY.join(nl)}${end ? `${nl}-----END ${kind}PRIVATE KEY-----` : ""}`;

test("PEM private key: body and END line are hidden, plain and as escaped JSON", () => {
  for (const [name, text] of [
    ["plain", `key:\n${pemOf("\n")}\nafter`],
    ["CRLF", `key:\r\n${pemOf("\r\n")}\r\nafter`],
    ["indented", `key:\n${pemOf("\n  ")}\nafter`],
    ["JSON", JSON.stringify({ content: pemOf("\n") + "\nafter" })],
    ["no type", `${pemOf("\n", true, "")}\nafter`],
  ]) {
    assert.equal(T.findSecrets(text).length, 1, name);
    const out = T.redactSecrets(text, "[R]");
    assert.ok(!out.includes(X(20)) && !out.includes("END"), `${name}: ${JSON.stringify(out)}`);
    assert.ok(out.includes("after"), `${name}: text after the key stays`);
  }
  assert.equal(T.redactSecrets(`${pemOf("\n")}\nafter`, "[R]"), "[R]\nafter", "the trailing newline is not taken");
});

test("a truncated PEM key without END is hidden to the end of its base64", () => {
  const text = `${pemOf("\n", false)}\n- next: yes`;
  const out = T.redactSecrets(text, "[R]");
  assert.equal(out, "[R]\n- next: yes");
  const json = JSON.stringify({ content: `${pemOf("\r\n", false)}\r\n- next` });
  assert.equal(T.redactSecrets(json, "[R]"), '{"content":"[R]\\r\\n- next"}');
});

test("PEM body pattern is linear", () => {
  for (const nl of ["\n", "\\n"]) {
    const text = "-----BEGIN RSA PRIVATE KEY-----" + `${nl}AAAA`.repeat(250_000);
    const t0 = performance.now();
    assert.equal(T.findSecrets(text).length, 1);
    assert.equal(T.redactSecrets(text, "[R]"), "[R]");
    assert.ok(performance.now() - t0 < 1000, `${JSON.stringify(nl)}: ${Math.round(performance.now() - t0)} ms`);
  }
});

test("OpenAI project, service-account and admin keys are found; task- is not", () => {
  for (const key of ["sk-proj-" + "Ab3_dE".repeat(5) + "-" + X(40), "sk-svcacct-" + X(40), "sk-admin-" + X(40), "sk-ant-api03-" + X(30)]) {
    const text = `key ${key} end`;
    assert.equal(T.findSecrets(text).length, 1, key);
    assert.equal(T.redactSecrets(text, "[R]"), "key [R] end", key);
  }
  assert.deepEqual(T.findSecrets("task-" + X(25)), []);
  assert.deepEqual(T.findSecrets("run disk-" + X(25)), []);
});

test("JWT and sk- keys right after a JSON-escaped newline are found", () => {
  const jwt = "eyJ" + X(12) + "." + X(12) + "." + X(12);
  const sk = "sk-proj-" + X(30);
  for (const text of [JSON.stringify({ cmd: "line1\n" + jwt }), JSON.stringify({ cmd: "x\n" + sk }), JSON.stringify({ cmd: "x\t" + sk })]) {
    assert.ok(text.includes("\\n" + "eyJ") || text.includes("\\nsk-") || text.includes("\\tsk-"), text);
    assert.equal(T.findSecrets(text).length, 1, text);
    assert.ok(!T.redactSecrets(text, "[R]").includes(X(12)), text);
  }
  assert.deepEqual(T.findSecrets("an" + jwt), [], "a letter before it is still not a start");
});

test("no secret pattern starts with a lookbehind (it stops the engine's fast scan for the literal)", () => {
  for (const re of T.SECRET_PATTERNS) assert.ok(!re.source.startsWith("(?<") && !re.source.startsWith("(?:(?<"), re.source);
  assert.equal(T.findSecrets("sk-" + X(30)).length, 1, "the guard still allows the start of the text");
});

test("Bearer in any case", () => {
  for (const text of ["authorization: bearer " + X(30), "AUTHORIZATION: BEARER " + X(30)]) {
    assert.equal(T.findSecrets(text).length, 1, text);
    assert.ok(!T.redactSecrets(text, "[R]").includes(X(20)), text);
  }
});

test("findSecrets is linear on one long line with many hits", () => {
  const text = ("sk-" + X(30) + " ").repeat(100_000) + "\nend " + "sk-" + X(30);
  const t0 = performance.now();
  const hits = T.findSecrets(text);
  const ms = performance.now() - t0;
  assert.equal(hits.length, 100_001);
  assert.equal(hits[0].line, 1);
  assert.equal(hits[100_000].line, 2);
  assert.ok(ms < 1000, `${Math.round(ms)} ms`);
});

// ---- One pass: redaction before markup, failed records, hit lines ----
const user = (content, extra = {}) => ({ type: "user", message: { role: "user", content }, timestamp: "2026-04-21T10:00:00.000Z", ...extra });
const result = (content) => user([{ type: "tool_result", tool_use_id: "t1", content }]);
// The markup skeleton of a file: frame tags and fence lines, in order.
const skeleton = (md) => md.split("\n").filter((l) => /^(<details>|<\/details>|`{3,}|~{3,}|### |---$)/.test(l)).map((l) => l.replace(/[^<>/`~#-].*$/, ""));
const R = { redact: "[R]" };

test("exportMarkdown returns the file, counts, failed records and hits in one result", () => {
  const r = build(demoRows);
  assert.deepEqual(Object.keys(r).sort(), ["failed", "m", "md", "n", "secrets"]);
  assert.equal(typeof r.md, "string");
  assert.equal(r.failed, 0);
  assert.deepEqual(r.secrets, []);
});

test("redaction never takes the file's markup with it", () => {
  const cases = {
    "Bash summary ends in a key": [
      asst({ type: "tool_use", id: "t1", name: "Bash", input: { command: "export API_KEY=abcdefghijklmnop" } }),
      result("ok"),
      asst({ type: "text", text: "NEXT ANSWER" }),
    ],
    "token: before a fence": [asst({ type: "text", text: "Configure the token:\n\n```typescript\nconst c = 1;\n```\n\nThen run it." }), user("NEXT")],
    "prose ends in token: before a tool": [
      asst({ type: "text", text: "Let me check where you store the token:" }),
      asst({ type: "tool_use", id: "t1", name: "Grep", input: { pattern: "TOKEN" } }),
      user("NEXT"),
    ],
    "key at the end of prose before a tool": [
      asst({ type: "text", text: "token: abcdefghijklmnopqrstu" }),
      asst({ type: "tool_use", id: "t1", name: "Grep", input: { pattern: "x" } }),
    ],
    "key at the end of a thinking block": [asst({ type: "thinking", thinking: "password=abcdefghijklmnopq" }), user("NEXT")],
    "key at the end of a result": [result("secret: abcdefghijklmnopqrs"), user("NEXT")],
    "PEM in a result": [result(pemOf("\n") + "\nafter"), user("NEXT")],
  };
  for (const [name, rows] of Object.entries(cases)) {
    const raw = build(rows);
    const red = build(rows, ALL, {}, "9.9.9", R);
    assert.deepEqual(skeleton(red.md), skeleton(raw.md), name);
    assert.equal(red.md.split("<summary>").length, red.md.split("</summary>").length, name);
    assert.equal(red.secrets.length, raw.secrets.length, name);
    assert.ok(!/abcdefghijklmnop|xxxxxxxxxx/.test(red.md), `${name}: ${red.md}`);
    assert.ok(red.md.includes("NEXT") || !raw.md.includes("NEXT"), name);
  }
  const t = build(cases["token: before a fence"], ALL, {}, "9.9.9", R);
  assert.deepEqual(t.secrets, [], "the separator's spaces do not cross a line");
  assert.ok(t.md.includes("```typescript"));
});

test("header values are redacted before markup", () => {
  const key = "sk-ant-" + X(30);
  const rows = [{ type: "custom-title", customTitle: `Talk ${key}` }, user("hi", { cwd: `/p/${key}`, sessionId: "abc-1" })];
  const red = build(rows, ALL, {}, "9.9.9", R);
  assert.ok(red.md.startsWith("# Talk [R]\n"), red.md);
  assert.ok(red.md.includes("- PROJECT: `/p/[R]`"), red.md);
  assert.ok(!red.md.includes(X(10)));
  const raw = build(rows);
  assert.ok(raw.md.includes(key), "without redact the key stays");
  assert.equal(raw.secrets.length, red.secrets.length);
});

test("each hit's line is the line of the file it lands on", () => {
  const key = "ghp_" + X(34);
  const rows = [
    { type: "custom-title", customTitle: "T " + key },
    user(`one\ntwo ${key}\nthree token=${X(14)} and ${key}`, { cwd: "/p/" + key, sessionId: "s1" }),
    asst({ type: "thinking", thinking: `a\nb ${key}` }),
    asst({ type: "tool_use", id: "t1", name: "Zzz", input: { k: key } }),
    result(`x\n${pemOf("\n")}\ny ${key}`),
    asst({ type: "text", text: "plain" }),
  ];
  for (const opts of [undefined, R]) {
    const { md, secrets } = build(rows, ALL, {}, "9.9.9", opts);
    const lines = md.split("\n");
    assert.ok(secrets.length >= 9, JSON.stringify(secrets));
    for (const h of secrets) {
      const at = lines[h.line - 1] ?? "";
      const want = opts ? "[R]" : h.sample.slice(0, 6);
      assert.ok(at.includes(want), `${opts ? "redacted" : "raw"} line ${h.line}: ${JSON.stringify(at)} lacks ${want}`);
    }
  }
});

test("hit lines and redaction stay linear with many hits", () => {
  const text = ("sk-" + X(30) + " ").repeat(50_000);
  const t0 = performance.now();
  const { md, secrets } = build([user(text), result(text)], ALL, {}, "9.9.9", R);
  assert.equal(secrets.length, 100_000);
  assert.ok(!md.includes(X(30)));
  assert.ok(performance.now() - t0 < 3000, `${Math.round(performance.now() - t0)} ms`);
});

test("a record that fails is one line in the file and counted in the header", () => {
  const bad = { type: "assistant", timestamp: "2026-04-21T10:00:00.000Z" };
  Object.defineProperty(bad, "message", { enumerable: true, get() { throw new Error("boom"); } });
  const rows = [user("before"), bad, asst({ type: "text", text: "after" })];
  const idx = T.buildIndex([rows[0], rows[2]]); // the index reads every record too
  const r = T.exportMarkdown(rows, idx, ALL, T.exportMeta(rows, null, "x"), tr, "9.9.9", R);
  assert.equal(r.failed, 1);
  assert.ok(r.md.includes("before") && r.md.includes("after"));
  assert.ok(r.md.includes("\n\n> ⚠ FAILED RECORD\n\n"), r.md);
  assert.ok(r.md.split("\n---\n")[0].includes("- ⚠ FAILED 1"), "header lists it");
  assert.deepEqual([r.n, r.m], [2, 2], "a failed record is in neither count");
  assert.ok(!build([user("ok")]).md.includes("FAILED"), "no line without failures");
});

test("a record that fails mid-way leaves no half of itself and no hits", () => {
  const key = "ghp_" + X(34);
  const r = asst({ type: "text", text: key }, { type: "text", text: "second" });
  // the second block's text throws when read: the first block of the record was already built
  Object.defineProperty(r.message.content[1], "text", { enumerable: true, get() { throw new Error("boom"); } });
  const out = build([r, user("next")]);
  assert.equal(out.failed, 1);
  assert.ok(!out.md.includes(key), out.md);
  assert.deepEqual(out.secrets, []);
});

test("one pass: every record's blocks are built once", () => {
  let reads = 0;
  const r = { type: "user", timestamp: "2026-04-21T10:00:00.000Z" };
  Object.defineProperty(r, "message", { enumerable: true, get() { reads++; return { role: "user", content: "hello" }; } });
  const idx = T.buildIndex([r]);
  reads = 0;
  T.rowBlocks(r, idx, { full: true });
  const once = reads;
  reads = 0;
  T.exportMarkdown([r], idx, ALL, T.exportMeta([r], null, "x"), tr, "1");
  assert.equal(reads, once);
});

// ---- Dictionaries ----
// Every language has the same keys as English, nested objects (filter) included, and the
// same shape: a function in one language is a function in all of them.
let i18n = null;
const dicts = () => (i18n ??= new Function(section("i18n") + "\nreturn I18N;")());
const shape = (o, at = "") =>
  Object.entries(o).flatMap(([k, v]) =>
    v && typeof v === "object" ? shape(v, `${at}${k}.`) : [`${at}${k}:${typeof v === "function" ? "function" : typeof v}`],
  ).sort();

test("every I18N dictionary has the same keys", () => {
  const I18N = dicts();
  const en = shape(I18N.en);
  assert.deepEqual(Object.keys(I18N).sort(), ["ar", "en", "es", "fr", "ru", "zh"]);
  for (const [lang, dict] of Object.entries(I18N)) assert.deepEqual(shape(dict), en, lang);
  const exp = ["exportBtn", "exportTitle", "expProject", "expBranch", "expDates", "expSession", "expResume", "expIncluded", "expCount", "expLost", "expWillExport", "expSecrets", "expShow", "expRedact", "expRedacted", "expDownload", "expCopy", "expBusy", "expYou"];
  for (const k of exp) assert.ok(k in I18N.en, `en lacks ${k}`);
});

test("export labels read in every language", () => {
  for (const [lang, t] of Object.entries(dicts())) {
    const { md } = T.exportMarkdown(demoRows, T.buildIndex(demoRows), ALL, T.exportMeta(demoRows, { bad: 1, dups: 2, apiReq: 3 }, "demo.jsonl"), t, "9.9.9");
    assert.ok(!/undefined|NaN|\[object|=>/.test(md.split("\n---\n")[0]), `${lang} header`);
    for (const s of [t.expCount(3, 7), t.expLost(1, 2, 3), t.expWillExport(3, 7, "12k", "4 KB"), t.expSecrets(2)])
      assert.ok(!/undefined|NaN|\[object/.test(s), `${lang}: ${s}`);
    assert.ok(t.expCount(3, 7).includes("3") && t.expCount(3, 7).includes("7"), lang);
    assert.ok(["12k", "4 KB"].every((x) => t.expWillExport(3, 7, "12k", "4 KB").includes(x)), lang);
  }
});

// ---- Small things of the final review ----
test("FILTERS is the one list of filters: classes, toolbar and dialog boxes follow it", () => {
  assert.deepEqual(T.FILTERS, ["thinking", "tools", "results", "system", "hooks", "ui"]);
  assert.deepEqual(Object.keys(T.FILTER_CLASSES).sort(), [...T.FILTERS].sort());
  const xk = [...html.matchAll(/data-xk="([a-z]+)"/g)].map((x) => x[1]);
  assert.deepEqual(xk, [...T.FILTERS, "reader"], "the dialog's boxes, in toolbar order");
  for (const k of T.FILTERS) assert.ok(html.includes(`id="f-${k}"`), `toolbar box f-${k}`);
  assert.ok(!/EXPORT_KINDS|thinking: true, tools: true/.test(section("export")), "no copy of the list in the export");
});

test("n/N do not move the feed under the export dialog", () => {
  assert.match(html, /document\.addEventListener\("keydown", \(e\) => \{\s*const t = e\.target;\s*if \(panel\.open \|\| xp\.open \|\|/);
});

test("the building line is announced", () => {
  assert.match(html, /<p id="xp-busy" role="status" hidden><\/p>/);
});

test("the diff heading is built in one place", () => {
  assert.equal(html.split('joinDot("📝 diff"').length - 1, 1);
  const p = { file: "a.txt", add: 2, del: 1, lines: [] };
  assert.equal(T.diffSummary(p), "📝 diff · a.txt · +2 −1");
});

test("the header names the human neutrally", () => {
  const I18N = dicts();
  assert.deepEqual([I18N.ru.expYou, I18N.fr.expYou, I18N.es.expYou], ["Вы", "Vous", "Usted"]);
});

test("counts read without plural agreement: label, then the numbers", () => {
  for (const [lang, t] of Object.entries(dicts())) {
    assert.match(t.expCount(3, 7), /[:：]\s?3\s\S+\s7$/, `${lang}: ${t.expCount(3, 7)}`);
    assert.match(t.expWillExport(3, 7, "12k", "4 KB"), /[:：]\s?3\s\S+\s7\s·/, `${lang}: ${t.expWillExport(3, 7, "12k", "4 KB")}`);
  }
});

// ---- Residual pass ----
const GHP = "ghp_" + "A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8";
const tool = (name, input) => asst({ type: "tool_use", id: "t-" + name, name, input });
const summaryLine = (md) => md.split("\n").find((l) => l.startsWith("<details><summary>"));

test("R1: a key cut short in a tool card hint never reaches the summary", () => {
  const cases = [
    [tool("Bash", { command: `git clone https://${GHP}@github.com/x/y` }), "command=[R]"],
    [tool("Bash", { command: `curl -H "Authorization: Bearer abcdefghijklmnopqrstuvwxyz0123456789"` }), "command=[R]"],
    [tool("mcp__x__y", { cmd: `export GH=${GHP}` }), "cmd=[R]"],
    [tool("Bash", { command: `export GH=${GHP}`, description: "set it" }), "command=[R] · description=set it"],
  ];
  for (const [row, want] of cases) {
    const red = build([row], ALL, {}, "9.9.9", R);
    const raw = build([row]);
    const line = summaryLine(red.md);
    assert.ok(line.includes(want), line);
    assert.ok(!line.includes(GHP.slice(4, 8)) && !line.includes("abcd"), line);
    assert.ok(!red.md.includes(GHP.slice(4, 14)) && !red.md.includes("abcdefghij"), red.md);
    assert.equal(red.secrets.length, raw.secrets.length, "the same hits with and without redaction");
    const at = red.md.split("\n").indexOf(line) + 1;
    assert.ok(red.secrets.some((h) => h.line === at), `a hit listed on the summary line ${at}: ${JSON.stringify(red.secrets)}`);
    assert.equal(summaryLine(raw.md), summaryLine(mk([row])), "without redaction the card reads as before");
  }
  const plain = build([tool("mcp__x__y", { cmd: "ls -la", path: "/tmp" })], ALL, {}, "9.9.9", R);
  assert.ok(summaryLine(plain.md).includes("cmd=ls -la · path=/tmp"));
  assert.deepEqual(plain.secrets, []);
});

test("R2: a one-line part is folded before redaction", () => {
  const rows = [
    { type: "custom-title", customTitle: "Fix password:\n   abcdefghijklmnopqr", sessionId: "s1" },
    tool("mcp__a__b", { q: "password:\nhunter2hunter2hunter2" }),
  ];
  const red = build(rows, ALL, {}, "9.9.9", R);
  assert.ok(red.md.startsWith("# Fix [R]\n"), red.md.slice(0, 40));
  assert.ok(!/abcdefghijklm|hunter2/.test(red.md), red.md);
  const f = T.exportFileName(T.exportMeta(rows, null, "f.jsonl"));
  assert.ok(f.endsWith("-session-s1.md"), f);
  assert.equal(T.escSummary("a \n  b\r\nc"), "a b c", "folding reads as before");
});

test("R3: a PEM key in JSON inside JSON is hidden whole", () => {
  for (const nl of ["\n", "\r\n"]) {
    const text = JSON.stringify({ args: JSON.stringify({ key: pemOf(nl) + nl + "after" }) });
    assert.ok(text.includes("\\\\n"), text.slice(0, 80));
    assert.equal(T.findSecrets(text).length, 1);
    const out = T.redactSecrets(text, "[R]");
    assert.ok(!out.includes(X(20)) && !out.includes("END"), out);
    assert.ok(out.includes("after"));
  }
  const slow = "-----BEGIN RSA PRIVATE KEY-----" + "\\\\nAAAA".repeat(250_000);
  const t0 = performance.now();
  assert.equal(T.redactSecrets(slow, "[R]"), "[R]");
  assert.ok(performance.now() - t0 < 1000, `${Math.round(performance.now() - t0)} ms`);
});

test("R4: escaped backticks and spans across lines do not shelter a frame tag", () => {
  assert.equal(T.defuseProse("\\`</details>`"), "\\`&lt;/details>`", "an escaped backtick opens nothing");
  assert.equal(T.defuseProse("a `b\nc` </details> `d`"), "a `b\nc` &lt;/details> `d`");
  assert.equal(T.defuseProse("a `b\nc` </details> `"), "a `b\nc` &lt;/details> `", "the paragraph still has a span open");
  assert.equal(T.defuseProse("see \\`<!--` here\nHIDDEN TEXT\n-->` end"), "see \\`&lt;!--` here\nHIDDEN TEXT\n-->` end");
  assert.equal(T.defuseProse("x `</details>` y"), "x `</details>` y", "a span on one line is still skipped");
  assert.equal(T.defuseProse("a `b\n\nx `</details>` y"), "a `b\n\nx `</details>` y", "a blank line ends the paragraph");
  assert.equal(T.defuseProse("\\\\`</details>`"), "\\\\`</details>`", "two backslashes escape each other");
});

// ---- Mini round ----
test("N1: a backslash inside a code span escapes nothing — the line is escaped conservatively", () => {
  assert.equal(T.defuseProse("`a\\`</details>`"), "`a\\`&lt;/details>`");
  assert.equal(T.defuseProse("`a\\`</details>`\nnext <!--"), "`a\\`&lt;/details>`\nnext &lt;!--", "and the rest of the paragraph");
  assert.equal(T.defuseProse("x `</details>` y"), "x `</details>` y");
});

test("N2: a JSON-escaped newline between the separator and the value does not hide it", () => {
  const body = JSON.stringify({ y: "password:\n   hunter2hunter2hunter2" });
  assert.equal(T.findSecrets(body).length, 1, body);
  assert.ok(!T.redactSecrets(body, "[R]").includes("hunter2"), T.redactSecrets(body, "[R]"));
  const before = JSON.stringify({ y: "api_key\n= abcdefghijklmnopq" });
  assert.ok(!T.redactSecrets(before, "[R]").includes("abcdefghijklm"), before);
  const md = mk([asst({ type: "tool_use", id: "t1", name: "mcp__a__b", input: { y: "password:\n   hunter2hunter2hunter2", z: 1 } })]);
  assert.ok(md.includes("hunter2"), "without redaction it stays");
  const red = build([asst({ type: "tool_use", id: "t1", name: "mcp__a__b", input: { y: "password:\n   hunter2hunter2hunter2", z: 1 } })], ALL, {}, "9.9.9", R);
  assert.ok(!red.md.includes("hunter2"), red.md);
  assert.deepEqual(T.findSecrets("Our password policy:\nthe token budget is fine"), []);
});

test("N2: escaped whitespace around the separator stays linear", () => {
  const MB = 1_000_000;
  for (const [name, text] of Object.entries({
    "password: + \\n repeated": "password:" + "\\n".repeat(MB / 2),
    "password: + \\n repeated + quote": "password:" + "\\n".repeat(MB / 2) + '"',
    "password + \\n repeated, no separator": "password" + "\\n".repeat(MB / 2),
    "password: + real newlines": "password:" + "\n".repeat(MB),
    "password: + space-\\n pairs": "password:" + " \\n".repeat(MB / 3) + '"',
    "password:\\n repeated": "password:\\n".repeat(MB / 11),
  })) {
    const t0 = performance.now();
    T.findSecrets(text);
    T.redactSecrets(text, "[R]");
    const ms = performance.now() - t0;
    assert.ok(ms < 1000, `${name}: ${Math.round(ms)} ms`);
  }
});
