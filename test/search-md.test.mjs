// Search reads what the feed shows: blocks drawn as Markdown are searched as rendered
// text, not as source — a phrase across **bold** is found, "**" and link URLs are not.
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
  section("triage") + section("rules") + "\nreturn { buildIndex, rowSearchParts, htmlText, searchTerms, textMatches, MAX_PROSE };",
)();

// The page renders esc()-ed text with marked (lib/marked.min.js, UMD) and its own renderer.
const markedSrc = readFileSync(new URL("../lib/marked.min.js", import.meta.url), "utf8");
const marked = {};
new Function("exports", "module", markedSrc)(marked, {});
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
new Function("marked", "esc", section("markdown renderer"))(marked, esc);
const shown = (md) => T.htmlText(marked.parse(esc(md)));
const finds = (md, q) => T.textMatches(shown(md), T.searchTerms(q));

test("htmlText is the text a browser shows: tags dropped, line breaks kept, entities decoded once", () => {
  assert.equal(T.htmlText("<p>a <strong>b</strong></p>\n<p>c</p>"), "a b\nc");
  assert.equal(T.htmlText("one<br>two<br/>three"), "one\ntwo\nthree");
  assert.equal(T.htmlText("&lt;b&gt; &amp;&amp; &quot;q&quot; &#39;s&#39; &amp;lt;"), `<b> && "q" 's' &lt;`);
  assert.equal(T.htmlText("&#1071; &#x44f;"), "Я я");
  assert.equal(T.htmlText(""), "");
});

test("a phrase across Markdown formatting is found, as the feed shows it", () => {
  assert.equal(finds("Это **очень важно** сейчас", '"очень важно сейчас"'), true);
  assert.equal(finds("файл `index.html` поменян", '"файл index.html поменян"'), true);
  assert.equal(finds("строка 1\nстрока 2", '"1 строка"'), true, "a line break is a space, not glued words");
  assert.equal(finds("a && b <tag>", '"a && b <tag>"'), true);
  assert.equal(finds("код:\n```\nx &lt; y\n```", '"x &lt; y"'), true, "an entity written in code stays as written");
});

test("Markdown syntax and link targets are not hits: the feed doesn't show them", () => {
  assert.equal(finds("вот эта.\n\n- **Какой это был дубль.**", ".*"), false);
  assert.equal(finds("**жирный**", "**"), false);
  assert.equal(finds("см. [инструкцию](https://example.com/guide)", "example.com"), false);
  assert.equal(finds("см. [инструкцию](https://example.com/guide)", "инструкцию"), true);
  assert.equal(finds("голый адрес https://example.com/x", "example.com"), true);
});

test("rowSearchParts renders exactly the blocks the feed draws as Markdown", () => {
  const idx = T.buildIndex([]);
  const plain = (s) => `«${s}»`;
  const parts = (r) => T.rowSearchParts(r, idx, plain).map((p) => [p.kind.split(" ")[0], p.text]);
  // human prose, a reply, thinking: Markdown
  assert.deepEqual(parts({ type: "user", message: { content: "**hi**" } }), [["user", "«**hi**»"]]);
  const a = {
    type: "assistant",
    message: {
      content: [
        { type: "text", text: "**A**" },
        { type: "thinking", thinking: "*t*" },
        { type: "tool_use", id: "t1", name: "Bash", input: { command: "ls **" } },
      ],
    },
  };
  const pa = parts(a);
  assert.deepEqual(pa.slice(0, 2), [["assistant", "«**A**»"], ["thinking", "«*t*»"]]);
  assert.ok(!pa[2][1].includes("«"), "a tool call is shown as raw text");
  // a tool result is a <pre>: raw
  const res = { type: "user", message: { content: [{ type: "tool_result", tool_use_id: "t1", content: "**raw**" }] } };
  assert.deepEqual(parts(res), [["tool-result", "**raw**"]]);
  // a rule with md: only its body is Markdown, the summary line is plain text
  const pr = { type: "pr-link", prRepository: "o/r", prNumber: 5, prUrl: "https://x/**y**" };
  const pp = T.rowSearchParts(pr, T.buildIndex([pr]), plain);
  assert.equal(pp.length, 1);
  assert.equal(pp[0].text, "o/r · #5 · «https://x/**y**»");
  // without a renderer (Node, tests) the text stays the source
  assert.deepEqual(T.rowSearchParts({ type: "user", message: { content: "**hi**" } }, idx).map((p) => p.text), ["**hi**"]);
});

test("the bound applies to the source, as the feed cuts it before rendering", () => {
  const idx = T.buildIndex([]);
  const long = "a".repeat(T.MAX_PROSE) + " TAIL";
  const [p] = T.rowSearchParts({ type: "user", message: { content: long } }, idx, (s) => s);
  assert.equal(p.text.length, T.MAX_PROSE);
});

test("a block drawn as prose shows only its body: its summary line is not searched", () => {
  // a sent queue item: the feed draws the message, not "enqueue · …"
  const q = { type: "queue-operation", operation: "enqueue", content: "see [docs](https://quokka.example/x)" };
  const idx = T.buildIndex([q]);
  const s = T.rowSearchParts(q, idx, (x) => shown(x));
  assert.equal(s.length, 1);
  assert.ok(!T.textMatches(s[0].text, ["enqueue"]), s[0].text);
  assert.ok(!T.textMatches(s[0].text, ["quokka"]));
  assert.ok(T.textMatches(s[0].text, ["docs"]));
});

test("a backslash escape before a character we escape shows the character, not an entity", () => {
  const shown1 = (md) => shown(md).trim();
  // esc() turns `\"` into `\&quot;`: marked took `\&` as an escaped `&` and showed "&quot;"
  assert.equal(shown1('use \\"q\\" here'), 'use "q" here');
  assert.equal(shown1("\\'s \\<b\\> \\&"), "'s <b> &");
  assert.equal(finds('say \\"hi\\"', "&quot;"), false);
  // CommonMark: `\&` keeps what follows from being an entity
  assert.equal(shown1("\\&quot;"), "&quot;");
  assert.equal(shown1("a \\\\ b \\* c"), "a \\ b * c", "other escapes as before");
  assert.equal(shown1("`\\\"`"), '\\"', "in code a backslash is just a backslash");
  // a link title and text with an escaped quote
  assert.equal(shown1('[a \\"b\\"](https://x.example/)'), 'a "b"');
});

test("a NUL the browser drops is dropped from the searched text too", () => {
  assert.equal(T.htmlText("<p>foo\0bar</p>"), "foobar");
});
