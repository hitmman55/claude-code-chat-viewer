// Record types new in CLI 2.1.311–2.1.333 (corpus check 2026-12-01: 122 files).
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
const T = new Function(section("triage") + section("rules") + "\nreturn { describeRecord, computeStats };")();

const sid = "512071d1-cf00-4e52-855a-75e49f21cc3b";
const owner = { type: "session-owner", accountUuid: "f89cbcf9-0000", organizationUuid: "b32c73f1-0000", sessionId: sid };
const flowRecords = { type: "data-flow-records", v: 1, sessionId: sid, records: [{ tool_name: "HookText", event_id: "event_1" }] };
const flowIncomplete = { type: "data-flow-incomplete", v: 1, sessionId: sid, codes: [9, 24] };
const toolsUsed = { type: "tools-used", tools: ["Read", "Bash"], sessionId: sid };
const derived = { type: "derived-from", v: 1, sessionId: sid, sessions: [{ type: "claude_code_session", id: "0a1b2c3d-4e5f", via: "resume" }] };

test("no record type of CLI 2.1.333 is flagged as new", () => {
  assert.deepEqual(T.computeStats([owner, flowRecords, flowIncomplete, toolsUsed, derived]).newTypes, []);
});

test("account ids and data-flow bookkeeping are hidden, and counted as hidden", () => {
  for (const r of [owner, flowRecords, flowIncomplete]) assert.equal(T.describeRecord(r).hide, true, r.type);
  assert.deepEqual(T.computeStats([owner, owner, flowRecords, flowIncomplete]).hidden, {
    "data-flow-incomplete": 1,
    "data-flow-records": 1,
    "session-owner": 2,
  });
});

test("tools-used is a UI line with the tool names", () => {
  const s = T.describeRecord(toolsUsed);
  assert.ok(!s.hide);
  assert.equal(s.kind, "ui");
  assert.match(s.summary, /Read, Bash/);
  assert.equal(s.body, null);
});

test("derived-from says which session this one continues and how", () => {
  const s = T.describeRecord(derived);
  assert.ok(!s.hide);
  assert.equal(s.kind, "system");
  assert.match(s.summary, /resume/);
  assert.match(s.summary, /0a1b2c3d-4e5f/);
  // malformed: still a line, never a crash
  assert.doesNotThrow(() => T.describeRecord({ type: "derived-from", sessions: "x" }));
  assert.doesNotThrow(() => T.describeRecord({ type: "tools-used", tools: [{ toString: 1 }] }));
});

test("derived-from with a huge list stays one bounded line", () => {
  const many = { type: "derived-from", sessions: Array.from({ length: 5000 }, (_, i) => ({ id: `s${i}`, via: "resume" })) };
  assert.ok(T.describeRecord(many).summary.length <= 201);
});
