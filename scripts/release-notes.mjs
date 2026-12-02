#!/usr/bin/env node
// Release notes for a tag: the CHANGELOG section of that version plus the download
// and privacy notes, then the same in every other UI language, folded: the version's
// part from release-notes/<tag>/<lang>.md, the rest from release-notes/footer/<lang>.md.
// A missing translation stops the release. Run after build-single.mjs — the asset size
// is read from dist/.
//
// Usage: node scripts/release-notes.mjs v0.1.1 > dist/notes.md
//        node scripts/release-notes.mjs v0.1.1 --translations-only --size-kb 148
//          — only the folded translations, to add to a release published before them
//          (no dist/ then: the size as the English notes of that release give it).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const tag = args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--size-kb") || process.env.GITHUB_REF_NAME;
const onlyTranslations = args.includes("--translations-only");
const sizeArg = args.includes("--size-kb") ? Number(args[args.indexOf("--size-kb") + 1]) : null;
if (!tag) {
  console.error("error: pass the tag, e.g. v0.1.1");
  process.exit(1);
}
const version = tag.replace(/^v/, "");

const changelog = fs.readFileSync(path.join(repoRoot, "CHANGELOG.md"), "utf8");
const start = changelog.indexOf(`## [${version}]`);
if (start < 0) {
  console.error(`error: no "## [${version}]" section in CHANGELOG.md`);
  process.exit(1);
}
const next = changelog.indexOf("\n## [", start + 1);
const section = changelog
  .slice(changelog.indexOf("\n", start) + 1, next < 0 ? undefined : next)
  .replace(/\n\[[^\]]+\]: \S+/g, "") // link definitions at the end of the file
  .trim();

const asset = `claude-code-transcript-viewer-${tag}.html`;
const assetPath = path.join(repoRoot, "dist", asset);
const sizeKb = sizeArg || (fs.existsSync(assetPath) ? Math.round(fs.statSync(assetPath).size / 1024) : null);

const repo = "https://github.com/hitmman55/claude-code-transcript-viewer";

// The UI languages other than English, in the README's order.
const LANGS = [
  ["ru", "Русский", "README.ru.md"],
  ["es", "Español", "README.es.md"],
  ["fr", "Français", "README.fr.md"],
  ["zh", "中文", "README.zh-CN.md"],
  ["ar", "العربية", "README.ar.md"],
];
const notesDir = process.env.RELEASE_NOTES_DIR || path.join(repoRoot, "release-notes"); // the env: tests only
const read = (...p) => {
  const f = path.join(notesDir, ...p);
  const t = fs.existsSync(f) ? fs.readFileSync(f, "utf8").trim() : "";
  if (!t) {
    console.error(`error: release-notes/${p.join("/")} is missing or empty — every UI language needs its notes`);
    process.exit(1);
  }
  return t;
};
// v0.1.0's notes were written by hand, not taken from CHANGELOG.md: its translations
// (and release-notes/v0.1.0/en.md, the English they translate) are the whole text.
const WHOLE = new Set(["v0.1.0"]);
const translated = LANGS.map(([code, name, readme]) => {
  const body = read(tag, `${code}.md`);
  if (WHOLE.has(tag)) return `<details${code === "ar" ? ' dir="rtl"' : ""}><summary><b>${name}</b></summary>\n\n${body}\n\n</details>`;
  const footer = read("footer", `${code}.md`)
    .replaceAll("{asset}", asset)
    .replaceAll("{size}", sizeKb ? ` (${sizeKb} KB)` : "")
    .replaceAll("{readme}", `${repo}/blob/main/${readme}`);
  const rtl = code === "ar" ? ' dir="rtl"' : "";
  return `<details${rtl}><summary><b>${name}</b></summary>\n\n${body}\n\n${footer}\n\n</details>`;
}).join("\n\n");

if (onlyTranslations) {
  console.log(translated);
  process.exit(0);
}

console.log(`${section}

## 📥 Download

Grab **\`${asset}\`** from the assets below${sizeKb ? ` (${sizeKb} KB, [marked](https://github.com/markedjs/marked) v12 inlined)` : ""}. One file: double-click to open in any modern browser. No install, no server, no CDN — works offline.

## Privacy

The viewer makes no automatic network requests; your transcripts stay on your machine. Markdown images in transcripts are shown as inert text (never fetched); images stored inside a transcript (base64) are drawn from the file itself. Links open only on click, with \`rel="noopener noreferrer nofollow"\`. Before sharing a transcript, see [what's personal in it](${repo}#whats-personal-in-a-transcript).

## Where to find your transcripts

\`\`\`
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
\`\`\`

where \`<project-slug>\` is your working directory with every character other than a letter or digit replaced by \`-\`.

[README](${repo}#claude-code-transcript-viewer) · [Changelog](${repo}/blob/main/CHANGELOG.md) · Live demo with a "Try with example" button: <https://hitmman55.github.io/claude-code-transcript-viewer/>

---

${translated}`);
