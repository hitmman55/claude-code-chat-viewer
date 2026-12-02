<p align="center">
  <b>English</b> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.zh-CN.md">中文</a> ·
  <a href="README.ar.md">العربية</a>
</p>

# Claude Code Transcript Viewer

Open a Claude Code session from `~/.claude/projects/` to read and search your messages, Claude’s replies and thinking, tool calls, file changes and subagent reports. You can export the session as Markdown for your archive or another AI, with detected keys and passwords replaced. The viewer is a single HTML file. It runs offline from `file://` without installation or a server. Your transcripts stay on your machine.

<p align="center">
  <a href="https://hitmman55.github.io/claude-code-transcript-viewer/">
    <img src="https://img.shields.io/badge/▶-LIVE%20DEMO-2ea043?style=for-the-badge" alt="Live demo" />
  </a>
  <a href="https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87-DOWNLOAD%20HTML-1f6feb?style=for-the-badge" alt="Download the single HTML file" />
  </a>
</p>

<p align="center">
  <img src="demo.gif" alt="Opening the example, searching, reader mode, a diff and the export dialog" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-Unlicense-blue" alt="License: Unlicense" />
  <img src="https://img.shields.io/badge/runtime%20deps-0-brightgreen" alt="Zero runtime dependencies" />
  <img src="https://img.shields.io/badge/offline-first-success" alt="Offline first" />
  <img src="https://img.shields.io/badge/i18n-6%20languages-informational" alt="6 UI languages" />
</p>

Reads the transcript format up to Claude Code 2.1.333 · [How it compares with other tools](#alternatives)

## Why

Claude Code saves each session to `~/.claude/projects/<project>/<session-uuid>.jsonl`. Each line holds one record, such as a user message, a model reply, a thinking block, a tool call (tool_use), its result (tool_result) or an attachment. These files are hard to read by hand. The built-in `/resume` and `/export` commands reopen or export the conversation, but neither gives you a way to inspect its tool calls and service records.

Open the `.jsonl` in the viewer to see each role in a different color. You can filter the feed and expand or collapse thinking, tool calls and results.

## How it differs

- The HTML file runs without installation. It starts no server, opens no port and makes no automatic network requests.
- The feed labels subagent reports, context compactions, queued messages, declined tool calls and images. When a Claude Code update introduces an unfamiliar record type, the stats line flags it and the UI state filter lets you read it.
- The viewer keeps command wrappers, hook output and automated notifications separate from your messages in both the feed and the counts.
- The interface comes in six languages, with a right-to-left layout for Arabic. Messages in any language keep their original script.

## Alternatives

These tools read the same files. The comparison follows their READMEs and documentation as of December 2026.

|  | Install | How it runs | All sessions, search across them | Live updates | Export | Hides secrets on export | UI languages |
|---|---|---|---|---|---|---|---|
| **This viewer** | none | a page in the browser, also from `file://` | no: one session at a time | no | Markdown | yes, by pattern (on by default) | 6, Arabic right-to-left |
| [claude-code-log](https://github.com/daaain/claude-code-log) | `uvx` (Python) | command line and terminal UI → HTML and Markdown files; local server for search | yes | yes | HTML, Markdown, JSON | not stated | not stated |
| [claude-history](https://github.com/raine/claude-history) | install script, Homebrew, cargo | terminal UI | yes, fuzzy and semantic | optional background service re-indexes every 5–20 min | file, clipboard | not stated | not stated |
| [Omnilogue](https://github.com/jhlee0409/omnilogue) | desktop app | app; optional local server | yes, also for other coding assistants | yes | HTML, JSON | not stated | 5 |
| [claude-code-transcripts](https://github.com/simonw/claude-code-transcripts) | `uvx` (Python) | command line → HTML pages, Gist | list of sessions, archive of all | not stated | HTML, Gist | not stated | not stated |
| `claude --resume`, `/export` | built in | inside Claude Code | session picker across projects | — | plain text | not stated | — |

To browse and search all sessions together, see claude-code-log, claude-history or Omnilogue. Omnilogue and claude-code-log can update the view live. Omnilogue and claude-history support other coding assistants, and claude-code-log has experimental support. You can continue a session with `--resume`, claude-history, Omnilogue or the terminal UI in claude-code-log.

This viewer suits a computer where you can’t or don’t want to install software. A file or link opens on any computer. You can inspect a single session record by record, including unfamiliar types, or pass it to another AI as Markdown with detected keys replaced.

## What it shows

- **user** (blue) — real user messages
- **assistant** (green) — Claude's text replies
- **thinking** (purple) — extended thinking, collapsed by default
- **tool_use** (amber) — tool invocations with argument preview
- **tool_result** (cyan / red for errors) — tool responses
- **meta / task-note** (yellow) — system injections and `<task-notification>` from subagents
- **question → answer** — an `AskUserQuestion` call and the human's answer in one card
- **subagent report** (`↩ report`) names the task and shows the final report. When a background subagent finishes, you can see its token count, elapsed time and number of tool calls.
- **hooks** — hook runs and hook errors (own filter, off by default)
- **compaction** — a divider with the token drop; the compaction summary is collapsed
- **images** — screenshots and PDF pages stored in the transcript, drawn when you open their block
- **system / attachment / ui-state** covers service records, hidden by default. Values the CLI writes on every turn, such as the session title and permission mode, appear only when they change.

Each row has a colored bar on the left to mark its role. The layout follows a log, without chat bubbles.

<p align="center">
  <img src="screenshot.png" alt="Screenshot" width="900" />
</p>

## How to open

- Download the standalone HTML file from the [latest release](https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest) and double-click it. This is the simplest option and works offline whenever you need it.
- To edit the code, clone the repository. Keep `index.html` and the `lib/` folder together.
- To use the hosted page without downloading the HTML yourself, open <https://hitmman55.github.io/claude-code-transcript-viewer/>.

Select a `.jsonl` transcript with the file picker or drop it onto the page. To explore the viewer without your own file, use “Try with example” on the hosted page.

Claude Code transcripts live at:

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

To form `<project-slug>`, Claude Code takes the path to your working directory and replaces each character other than a letter or digit with `-`. For example, `/home/user/my_proj` becomes `-home-user-my-proj`.

### Claude Code runs on a server

If Claude Code runs on a remote Linux server and you read transcripts on a Mac or Windows laptop, the browser needs a local path to the files. There are two ways to get one.

- Mount the server as a drive over SFTP. Options include RaiDrive or SSHFS-Win on Windows, Mountain Duck on Mac or Windows, and `sshfs` on Mac or Linux. Open the transcript from the mounted drive as you would from a local folder.
- Copy the files. On Mac or Linux, run `rsync -a user@host:~/.claude/projects/ ~/claude-projects/`. Run it again to fetch just the changes. On Windows, use `scp -r user@host:~/.claude/projects/<project-slug> .` or the file panel in an SSH client such as Termius or WinSCP. You can read the copy while disconnected.

## Features

### Ways to load a file

- Select a `.jsonl` file with the browser’s file picker.
- Drop a file anywhere on the page. A dashed outline marks the drop zone. The viewer rejects folders and items that aren’t files.
- On the hosted page, the empty screen has a “Try with example” button. It loads the bundled `demo.jsonl`, which shows the main record types.

### Reading comfort

Turn on **Reader mode** in the header to skim or share a conversation. It keeps your messages (including `/compact` and its arguments), Claude’s text replies, question-and-answer cards, subagent reports and compaction dividers. It hides thinking, tool calls and service records.

Press `/` to search the session. Enter words in any order or put an exact phrase in quotes (`"a phrase"`). Search works in any script. Enter moves to the next match and Shift+Enter to the previous one. Outside the box, use `n` and `N`. The viewer loads the feed up to the match if needed. Esc clears the search. Select “only mine” to search your messages. Search covers what the filters show, up to 20 000 characters per message or 5 000 per service block, including tool results.

With the Tools filter on, you see each tool call. Turn it off to see one line for a run of calls between messages, such as `🔧 6 · Read ×3 · Bash ×2 · Grep`. Reader mode hides that line too.

Use `📋` in an entry’s header to copy its visible text. A checkmark appears for 1.2 s. The viewer uses `navigator.clipboard.writeText` with `document.execCommand` as a fallback for `file://`.

The stats line uses the same rules as the feed to count your messages and Claude’s replies. It excludes tool output, command wrappers and notifications from your count, merges duplicates after `--resume` and skips API request logs (CLI 2.1.300+). The transcript totals (`tokens ↑in ↓out`) count each API message once. Input includes cache reads and writes. Subagents have their own transcripts.

The viewer also counts broken lines and deliberately hidden records. Hover over `hidden N` to see the kinds it hid, including repeated values such as the title, delivered queue items, empty reminders, the echo of `/compact` and service records with no readable content. Hover over `? N new record types` for a list of unfamiliar record types and content blocks. The UI state filter shows those records as JSON.

- Next to the stats, `📋 claude --resume` copies `cd '<project dir>' && claude --resume <session id>` for you to paste. The button is hidden for subagent transcripts and for paths or IDs containing characters the shell could misread.
- Results from `Edit` and `Write` show a colored diff from the patch Claude Code saved with the result. The header shows `+N −M`.
- Cards for `TaskCreate` and `TaskUpdate` read like `#7 → completed · subject`. Since task numbers can restart within a session, the viewer uses the subject from the most recent creation of a task with that number.
- Known tools have icons and names such as `📖 Read file`, `🖥️ Shell` and `📝 Edit file`. Unknown tools and MCP tools use `🔧 {raw_name}`.
- The theme follows the system’s `prefers-color-scheme` by default. Click the sun or moon to choose a theme and keep it across sessions.
- Choose English, Русский, Español, Français, 中文 or العربية in the header. Arabic uses a right-to-left layout. The viewer remembers your language. Switching keeps the loaded records, expanded blocks and entry at the top of the screen.

### Export to Markdown

While a session is open, click **⬇ Export** beside `📋 claude --resume`. The dialog starts with the same six filter checkboxes, labels and settings as the feed, plus Reader mode. Changes in the dialog apply only to the export.

The file starts with the project, branch, dates, session ID and resume command. The header lists the included record types, “records: N of M”, omissions during reading and any records that failed to export. The conversation follows in full, including text cut short on screen. Your messages and Claude’s replies retain their Markdown. Thinking, tool calls and results go in collapsible `<details>` blocks. Tool output and JSON use code blocks. Images get captions only. Labels follow the interface language. Unknown record types appear as raw JSON if their filter is on.

“Records to export: N of M” is followed by the estimated token count and file size. The dialog counts possible keys and passwords using known key formats and patterns such as `token=` or `password=` followed by a long value. Click “show” for a masked list. “Replace them with [redacted]” is on by default for both “Download .md” and “Copy”. Review the file before sharing it. These patterns can flag harmless text or miss an unusual secret.

The page builds the file locally. “Download .md” saves it to disk, including from `file://`. “Copy” puts it on the clipboard.

### Performance & safety

- The viewer reads `.jsonl` as a stream with `file.stream()` and `TextDecoderStream`, without building one large string.
- Each record uses `content-visibility: auto` so the browser can skip layout and painting for off-screen entries in feeds with thousands of records.
- The feed loads up to 500 records at a time. “Load more N (M remaining)” loads the next batch.
- The six checkboxes (Thinking, Tools, Results, System / meta, Hooks and UI state) each switch a CSS class on the container. Changing a filter doesn’t re-render the feed.
- The viewer escapes HTML in each text block before parsing Markdown. Raw transcript HTML never reaches the DOM, so there’s no runtime DOM sanitizer. Markdown images display as text and are never fetched. Links are limited to `http(s)` and open with `rel="noopener noreferrer nofollow"`.
- The feed shows up to 20 000 characters of prose or 5 000 of a service block. The `📋` button copies only the visible text, keeping megabytes of output off the clipboard on an ordinary click. Use `⤢` to request the full entry.
- On a truncated entry, `⤢` (“Open in full”) opens a panel over the feed without changing its height. Choose plain text, Markdown or the record’s raw JSON, then use “Copy all” or “Save file”.
- The viewer can also read a `.json` file containing a plain JSON array or object as a list of records.

## Browser requirements

- Chrome / Edge 85+
- Firefox 105+
- Safari 15.4+

`content-visibility: auto` (Firefox 125+, Safari 18+) only speeds up scrolling of large files; without it everything works, just slower.

## Dependencies

The repository includes its only dependency in `lib/`.

- [marked](https://github.com/markedjs/marked) converts Markdown to HTML (~35 KB).

You can run the cloned repository offline. There’s no CDN dependency or need for Subresource Integrity checks.

## What's personal in a transcript

Before sharing a `.jsonl` transcript or a screenshot of the viewer, check what it reveals.

- The transcript contains every message, thinking block and tool result. File contents and command output can contain keys, tokens or passwords.
- Every record repeats absolute paths, your user name, the working directory and the Git branch.
- Records can contain your account email, the full system prompt and the text of your `CLAUDE.md` files. The System / meta and UI state filters hide these records by default. The one-line summary shows only counts. Expanding it reveals the contents.
- Stored images include screenshots and pages from PDFs read during the session.
- Full API request logs (`api-request*` lines, CLI 2.1.300+) can take up half the file. The viewer skips them when reading, but sharing the file includes them.

Claude Code saves oversized output separately in `<session>/tool-results/` next to the transcript. The viewer shows a ~2 KB preview and the path.

## Privacy

Transcripts stay in your browser on your machine. The viewer makes **no automatic network requests** and uses no CDN, analytics or remote fonts. It displays the URL of a Markdown image as plain text without fetching the image. It reads embedded base64 images directly from the transcript. External links (`http(s)` only) open in a new tab when you click them, with `rel="noopener noreferrer nofollow"`.

## Known limits

- The viewer reads the file as a stream and keeps its records in memory. In Chromium, a 200 MB file (30 000 records) opened in ~3 s and used ~170 MB of memory, excluding API request logs skipped during reading. Loading every chunk (12 000 entries) took ~40 s and ~1 GB of browser memory. Each successive chunk took longer to draw. The viewer doesn’t yet limit rendering to visible entries or support files of several GB.
- Markdown is the only export format. Each export covers the whole session with the selected filters. You can’t choose a stretch of conversation. Subagent reports appear in place, but the file doesn’t include their full transcripts. To save one entry, open `⤢` and choose “Save file”.
- Code blocks omit syntax highlighting to keep dependencies small.
- Editing and resending a message leaves both copies visible. The viewer doesn’t yet draw conversation branches as a tree.
- Service records show their original type names, such as `hook_success`, so new types don’t need translated badges.

## Development

All viewer code is in the HTML file. Edit it directly. Styles are in `<style>`, logic in `<script>` and translations in the `I18N` object near the top of the script.

Check syntax and run the tests without a browser (nothing to install):

```bash
node scripts/check-syntax.mjs  # syntax of the inline script
node --test test/*.test.mjs    # unit tests
```

The `triage` and `rules` sections classify records and define how to display each type. Both run without the DOM. The markers `// ===== <name> =====` and `// ===== end <name> =====` delimit each section so the tests can extract it from `index.html` and run it under Node. Supporting another record type usually takes one new rule table entry.

Pushing a `v*` tag triggers the release build in `.github/workflows/release.yml`. The notes start with the version’s section in `CHANGELOG.md`. Each other interface language has a `release-notes/v<version>/<lang>.md` file (`ru`, `es`, `fr`, `zh`, `ar`) with the same points and that language’s interface labels. Each translation includes the shared footer from `release-notes/footer/<lang>.md`. A missing translation fails the release. Run `node --test test/*.test.mjs` before tagging to catch missing translations for the newest CHANGELOG version. The workflow runs those tests after the tag is pushed.

## License

[Unlicense](LICENSE) places the project in the public domain. Use it however you like, without attribution.
