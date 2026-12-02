<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <b>中文</b> ·
  <a href="README.ar.md">العربية</a>
</p>

# Claude Code Transcript Viewer

**一个 HTML 文件就是一个 Claude Code 会话记录查看器。** 打开 `~/.claude/projects/` 中的一个会话，把它读成干净、可搜索的消息流：你的消息、Claude 的回复、思考过程、带 diff 的工具调用、子代理报告。可以导出为 Markdown——用于存档或交给另一个 AI——密钥和密码会被替换。无需安装，没有服务器，离线可用，也能从 `file://` 打开；会话记录永远不会离开你的电脑。

<p align="center">
  <a href="https://hitmman55.github.io/claude-code-transcript-viewer/">
    <img src="https://img.shields.io/badge/▶-在线试用-2ea043?style=for-the-badge" alt="在线试用" />
  </a>
  <a href="https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest">
    <img src="https://img.shields.io/badge/%E2%AC%87-%E4%B8%8B%E8%BD%BD%20HTML-1f6feb?style=for-the-badge" alt="下载单个 HTML 文件" />
  </a>
</p>

<p align="center">
  <img src="demo.gif" alt="打开示例、搜索、阅读模式、diff 和导出窗口" width="900" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/license-Unlicense-blue" alt="许可证：Unlicense" />
  <img src="https://img.shields.io/badge/runtime%20deps-0-brightgreen" alt="零运行时依赖" />
  <img src="https://img.shields.io/badge/offline-first-success" alt="离线可用" />
  <img src="https://img.shields.io/badge/i18n-6%20languages-informational" alt="6 种界面语言" />
</p>

支持 Claude Code 2.1.333 及更早版本的会话记录格式 · [与其他工具的比较](#同类工具)

## 为什么

Claude Code 把每次会话写入 `~/.claude/projects/<project>/<session-uuid>.jsonl` — 每行一条记录（用户消息、模型回复、thinking、tool_use、tool_result、attachment 等）。原始文件几乎无法阅读；内置命令如 `/resume` 和 `/export` 能重新打开或原样导出对话，但无法查看带有工具调用和服务记录的旧会话记录。

这个查看器把这样的 `.jsonl` 变成可读的时间流，按角色着色，服务块（thinking / tools / results）可折叠，附带过滤器。

## 有何不同

- **无需安装，无任何监听。** 只有一个 HTML 文件：没有服务器，没有开放端口，没有自动网络请求。
- **深入解读格式。** 子代理报告、压缩、排队中的消息、被拒绝的工具调用、图片，以及 Claude Code 每个版本新增的记录——都按其实际含义标注；尚不认识的记录类型会留在消息流中（归入 ui-state 过滤器），并在统计行中加以标记，绝不丢弃。
- **如实区分谁说了什么。** 命令包装、hook 输出和机器通知不会被计为或显示为你的消息。
- **不只是拉丁字母。** 六种界面语言，阿拉伯语使用 RTL；消息流按原样显示任何语言。

## 同类工具

还有一些不错的工具读取同样的文件。以下依据它们的 README 和文档（2026 年 12 月）：

|  | 安装 | 运行方式 | 全部会话及跨会话搜索 | 实时更新 | 导出 | 导出时隐藏密钥 | 界面语言 |
|---|---|---|---|---|---|---|---|
| **本查看器** | 无需安装 | 浏览器中的页面，也可从 `file://` 打开 | 否：一次一个会话 | 否 | Markdown | 是，按模式识别（默认开启） | 6 种，阿拉伯语从右到左 |
| [claude-code-log](https://github.com/daaain/claude-code-log) | `uvx`（Python） | 命令行和终端界面 → HTML 和 Markdown 文件；本地服务器用于搜索 | 是 | 是 | HTML、Markdown、JSON | 未说明 | 未说明 |
| [claude-history](https://github.com/raine/claude-history) | 安装脚本、Homebrew、cargo | 终端界面 | 是，模糊搜索和语义搜索 | 可选：后台服务每 5–20 分钟重建索引 | 文件、剪贴板 | 未说明 | 未说明 |
| [Omnilogue](https://github.com/jhlee0409/omnilogue) | 桌面应用 | 应用；可选本地服务器 | 是，也支持其他编程助手 | 是 | HTML、JSON | 未说明 | 5 种 |
| [claude-code-transcripts](https://github.com/simonw/claude-code-transcripts) | `uvx`（Python） | 命令行 → HTML 页面、Gist | 会话列表、全部存档 | 未说明 | HTML、Gist | 未说明 | 未说明 |
| `claude --resume`、`/export` | 内置 | Claude Code 内部 | 跨项目选择会话 | — | 纯文本 | 未说明 | — |

**它们更强的地方**：一次浏览和搜索所有会话（claude-code-log、claude-history、Omnilogue）、实时更新、支持 Claude Code 以外的编程助手（Omnilogue、claude-history；claude-code-log 为实验性支持），以及继续会话而不只是阅读它（`--resume`、claude-history、Omnilogue、claude-code-log 的终端界面）。

**适合用本工具的场合**：在不能或不想安装任何东西的机器上；一个文件或一个链接，在任何电脑上都能打开；仔细阅读一个会话——每条记录都按其实际含义标注，未知类型的记录不会丢失；以及把会话以 Markdown 交给另一个 AI，密钥已替换。

## 显示的内容

- **user**(蓝色)— 真实的用户消息
- **assistant**(绿色)— Claude 的文字回复
- **thinking**(紫色)— extended thinking，默认折叠
- **tool_use**(琥珀色)— 工具调用，附带参数预览
- **tool_result**(青色 / 错误为红色)— 工具响应
- **meta / task-note**(黄色)— 系统注入和子代理的 `<task-notification>`
- **问题 → 回答** — `AskUserQuestion` 调用与用户的回答合并为一张卡片
- **子代理报告**（`↩ report`）— 子代理的最终报告，并标注其任务名称；后台子代理结束时显示 token 数 · 用时 · 工具调用次数
- **hooks** — hook 的运行与错误（独立过滤器，默认关闭）
- **压缩（compaction）** — 一条分隔线，显示压缩前后的 token 数；压缩摘要默认折叠
- **图片** — 记录中保存的截图和 PDF 页面，展开所在的块时才显示
- **system / attachment / ui-state** — 服务记录（默认隐藏）；CLI 每轮都会重写的值（会话标题、权限模式）只在发生变化时显示

每个块都是独立的一行，左侧有彩色条。没有聊天气泡：这是一份日志，不是聊天界面。

<p align="center">
  <img src="screenshot.png" alt="截图" width="900" />
</p>

## 如何打开

按喜好选择：

**A. 下载单文件** — 最简单。从[最新 release](https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest) 下载独立 HTML，双击即可。一个文件，永久离线可用。

**B. 克隆仓库** — 想改代码就选这个。需要 `index.html` 和 `lib/` 目录。

**C. 在线使用** — 直接打开 <https://hitmman55.github.io/claude-code-transcript-viewer/>。无需下载。

打开后，点击文件选择器（或拖放文件，或点击「试用示例」按钮），选择一个 `.jsonl` 记录。

Claude Code 的记录位于：

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

其中 `<project-slug>` 是把你的工作目录中除字母和数字以外的所有字符都替换为 `-` 得到的名称。例如：`/home/user/my_proj` → `-home-user-my-proj`。

### Claude Code 运行在服务器上

Claude Code 常常运行在远程 Linux 机器上，而你在 Mac 或 Windows 笔记本上阅读。浏览器本身无法访问服务器——可以用以下两种方式之一把文件取过来：

- **把服务器挂载为磁盘** — 使用 SFTP 客户端，如 RaiDrive 或 SSHFS-Win（Windows）、Mountain Duck（Mac、Windows）或 `sshfs`（Mac、Linux）。然后像打开本地文件夹一样从该磁盘打开会话记录。
- **复制会话记录** — 在 Mac 或 Linux 上运行 `rsync -a user@host:~/.claude/projects/ ~/claude-projects/`（重复运行只会拉取有变化的部分）；在 Windows 上用 `scp -r user@host:~/.claude/projects/<project-slug> .` 或 SSH 客户端（Termius、WinSCP）的文件面板。副本完全无需连接即可阅读。

## 功能

### 如何加载文件

- **文件选择器** — 点击「选择文件」并选取一个 `.jsonl`。
- **拖放** — 把文件拖到页面任意位置。虚线边框标示拖放区域。文件夹和非文件的拖放会被温和拒绝。
- **试用示例** — 初始状态（在线访问时）显示一个按钮，加载内置的 `demo.jsonl` 展示主要的条目类型。

### 阅读体验

- **阅读模式** — 标题栏开关，只保留人和 Claude 说的话：你的消息（包括 `/compact` 及其参数）、Claude 的文本回复、问题 → 回答卡片、子代理报告和压缩分隔线。无 thinking，无工具调用，无服务记录。适合快速浏览，或分享一个干净的视图。
- **会话内搜索** — 标题栏中的搜索框（按 `/` 跳到这里）：词语顺序不限，用引号括起的 `"a phrase"` 按整句匹配，支持任何文字；Enter / Shift+Enter 在匹配结果之间逐条跳转（光标不在搜索框内时也可用 `n` / `N`），若该结果尚未加载，会把消息流一直渲染到它；Esc 清除搜索。「只看我的」只在你的消息中搜索。只能找到过滤器当前显示的内容，且每个块只搜索消息流显示的部分：消息为 20000 个字符，服务块（例如工具结果）为 5000 个字符。
- **连续工具调用** — 关闭 tools 过滤器后，两条消息之间的每一串工具调用只留下一行：`🔧 6 · Read ×3 · Bash ×2 · Grep`。打开 tools 则显示每一次调用；阅读模式下一条都不显示。
- **逐条消息复制** — 每条条目标题栏的 `📋` 按钮。把文本复制到剪贴板，显示 1.2 秒 `✓` 确认。使用 `navigator.clipboard.writeText`，对 `file://` 上下文回退到 `document.execCommand`。
- **如实的统计行** — 用户消息和模型回复按与消息流相同的规则计数（工具输出、命令包装和通知不算作你的消息）；`--resume` 之后的重复记录会合并；API 请求日志会被跳过（CLI 2.1.300+）。会话记录的 token 总量：`Token ↑输入 ↓输出`，每条 API 消息只计一次（输入包含缓存的读取和写入；子代理有各自的会话记录）。损坏的行会被计数，有意隐藏的记录也一样——`已隐藏 N`，悬停可查看类别（重复的值，例如标题；已送达的队列项；空提醒；`/compact` 的回显；没有可读内容的服务记录）。`? N 种新记录类型` 标出本版本尚不认识的记录类型和内容块：悬停可查看列表，这些记录仍以 JSON 形式留在消息流中，归入 ui-state 过滤器。
- **继续会话的命令** — 统计行旁边的 `📋 claude --resume` 会复制 `cd '<project dir>' && claude --resume <session id>`，可直接粘贴。子代理的会话记录不显示此按钮；路径或 ID 中含有 shell 可能误解的字符时也不显示。
- **差异（diff）** — `Edit` 或 `Write` 的结果以彩色 diff 显示改动，取自 Claude Code 随结果保存的补丁（patch），标题中显示 `+N −M`。
- **任务卡片** — `TaskCreate` / `TaskUpdate` 显示为 `#7 → completed · 主题`；主题取自该编号任务最近一次的创建记录（同一会话内编号会重新开始）。
- **友好的工具名称** — 已知工具配有图标（例如 `📖 Read file`、`🖥️ Shell`、`📝 Edit file`）。未知 / MCP 工具 → `🔧 {raw_name}`。
- **自动主题** — 查看器默认跟随系统的 `prefers-color-scheme`。点击太阳/月亮按钮固定选择；固定后跨会话保存。
- **六种界面语言** — English、Русский、Español、Français、中文、العربية。阿拉伯语自动切换为 RTL。标题栏中的下拉选择器，偏好会保存。切换语言时会保留你的位置：已加载的记录、已展开的块、屏幕顶部的条目。

### 导出为 Markdown

- **⬇ 导出** — 标题栏中 `📋 claude --resume` 旁的按钮，打开会话时显示。它会打开一个对话框，里面是与消息流上方相同的复选框（同样的六个，标签也相同）以及「阅读模式」。打开时它们与消息流一致；在对话框里更改不会影响消息流。
- **文件内容** — 先是文件头（项目、分支、日期、会话 id、恢复会话的命令、包含哪些类型的记录、「记录：N / M」、读取时未纳入的内容、无法导出的记录），然后是对话本身。文本完整导出，不受上面所述的显示上限限制。你的消息和 Claude 的回复保持为 Markdown；思考、工具调用和结果折叠在可展开的 `<details>` 块中，工具输出和 JSON 放在代码块里；图片只给出说明文字，不嵌入。标签使用界面语言。查看器尚不认识的记录类型，在其过滤器开启时以原始 JSON 写入。
- **密钥和密码** — 对话框显示「将导出的记录：N / M · ≈Token 数 · 大小」，并统计疑似密钥或密码的位置（已知的密钥格式、带长取值的 `token=` / `password=`）；点「显示」可看到它们的清单（已做掩码）。「替换为 [已隐藏]」默认开启，对「下载 .md」和「复制」都有效。这是启发式检测：可能把无害文本误报，也可能漏掉不常见的密钥——分享文件前请先通读。
- **不会发送到任何地方** — 文件在页面内生成；「下载 .md」保存到本地（`file://` 下也可用），「复制」放入剪贴板。

### 性能与安全

- **流式解析** — `.jsonl` 通过 `file.stream()` + `TextDecoderStream` 读取，不会整体加载为单个字符串。
- **原生虚拟化** — 每条记录使用 `content-visibility: auto`：浏览器跳过屏幕外条目的布局和绘制。可扩展到成千上万条记录。
- **分块渲染** — 每块 500 条，剩余部分通过「加载更多」按钮加载。
- **过滤器** — 六个复选框（thinking / tools / results / system / hooks / ui-state），通过容器上的单个 CSS 类切换类别（无需重新渲染）。
- **XSS 安全渲染** — 每个文本块在传入 markdown 解析器*之前*会先进行 HTML 转义。会话记录中的原始 HTML 永远不会进入 DOM，因此运行时不需要 DOM 净化器（sanitizer）。Markdown 图片被中和（显示为惰性文本，永不加载）。链接限制为 `http(s)` 并使用 `rel="noopener noreferrer nofollow"`。
- **大小限制** — prose 块截断至 20000 个字符，服务块截断至 5000 个字符。`📋` 按钮复制的是显示出来的内容，不超出这些限制，因此点一下绝不会复制兆字节级的文本；全文只在需要时通过 `⤢` 获取。
- **⤢ 查看全文** — 显示时被截断的条目带有 `⤢` 按钮：全文在消息流上方的面板中打开（纯文本 / markdown / 记录的原始 JSON），可「全部复制」和「保存文件」。消息流本身的高度不会改变。
- **`.json` 回退** — 如果文件不是 JSONL 而是普通的 JSON 数组/对象，会作为记录列表解析。

## 浏览器要求

- Chrome / Edge 85+
- Firefox 105+
- Safari 15.4+

`content-visibility: auto`（Firefox 125+、Safari 18+）只是让大文件滚动得更快；没有它一切照常工作，只是慢一些。

## 依赖

只有一个，在本地 `lib/` 中打包：

- [marked](https://github.com/markedjs/marked) — markdown → HTML(~35 KB)

没有 CDN，没有网络，没有 Subresource Integrity。克隆即可运行。

## 会话记录中的个人信息

一份会话记录包含的远不止对话本身。在分享 `.jsonl` 文件（或查看器截图）之前，请了解其中包含：

- 所有消息、thinking 块和工具输出，包括文件内容和命令输出——其中可能有密钥、token 或密码；
- 绝对路径、你的用户名、工作目录和 git 分支，每条记录都会重复出现；
- 账户邮箱、完整的系统提示词以及你的 `CLAUDE.md` 文件内容——这些记录默认隐藏（system / ui-state 过滤器），其一行摘要只显示计数，展开某条记录才会显示其内容；
- 图片：会话中读取的截图和 PDF 页面；
- 完整的 API 请求日志（`api-request*` 行，CLI 2.1.300+；最多可占文件的一半）——查看器会跳过它们，但它们仍在文件中。

过大的输出不在会话记录中：Claude Code 把它们保存在文件旁边的 `<session>/tool-results/` 中，查看器只显示约 2 KB 的预览和路径。

## 隐私

一切都在你的浏览器本地运行。查看器本身**不发起任何自动网络请求** — 没有 CDN，没有分析，没有远程字体。会话记录中嵌入的 Markdown 图片会被中和：以惰性文本形式显示（URL 可见但不会被获取）。外部链接（仅限 `http(s)`）只在你点击时才会在新标签页打开，并带有 `rel="noopener noreferrer nofollow"`。你的会话记录留在你的机器上。会话记录中以 base64 保存的图片直接从文件本身绘制，同样不会发出任何网络请求。

## 已知限制

- 文件以流式读取，但其所有记录都会保留在内存中。在 Chromium 中实测：200 MB（30000 条记录）约 3 秒打开，占用约 170 MB 内存；读取时跳过的 API 请求日志不计在内。把这样的文件读到底则更吃力：加载全部分块（12000 个条目）约需 40 秒、占用约 1 GB 浏览器内存，而且之后每一块的渲染都更慢。只渲染屏幕可见内容的消息流和对数 GB 文件的支持，目前都尚未实现。
- 导出只支持 Markdown，且总是导出整个会话：不能选择对话的一部分，文件中也没有子代理的完整记录（其报告仍留在消息流所显示的位置）。单个条目仍可通过 `⤢` →「保存文件」保存。
- 代码块中没有语法高亮（有意为之 — 保持依赖最小）。
- 编辑后重新发送的消息会出现两次——对话分支尚未以树形显示。
- 服务记录的标签显示原始记录类型名（例如 `hook_success`），不做翻译——这样新类型无需翻译。

## 开发

所有代码都在一个 HTML 文件里。直接编辑即可 — 样式在 `<style>`，逻辑在 `<script>`，翻译在脚本开头的 `I18N` 对象中。

不用浏览器就能检查语法、运行测试（无需安装任何东西）：

```bash
node scripts/check-syntax.mjs  # syntax of the inline script
node --test test/*.test.mjs    # unit tests
```

不依赖 DOM 的部分——记录分类和决定每种记录如何显示的规则表——位于脚本的 `triage` 和 `rules` 两个部分，各自在 `// ===== <name> =====` 与 `// ===== end <name> =====` 之间；测试会把它们从 `index.html` 中截取出来，在 Node 中运行。支持一种新的记录类型通常只需在规则表中加一项。

推送 `v*` 标签后，由 `.github/workflows/release.yml` 构建发布版本。发布说明是 `CHANGELOG.md` 中该版本的章节，后面是界面其他各语言的相同内容：`ru`、`es`、`fr`、`zh`、`ar` 各自的 `release-notes/v<version>/<lang>.md`（条目与 CHANGELOG 相同，界面文字按该语言界面中的显示来写），以及共用部分 `release-notes/footer/<lang>.md`。缺少任何一个翻译，发布就会失败。打标签之前请运行 `node --test test/*.test.mjs`：它会发现 CHANGELOG 最新版本缺少的翻译；而工作流要等标签推送之后才运行同样的测试。

## 许可证

[Unlicense](LICENSE) — 公有领域。随意使用，无需署名。
