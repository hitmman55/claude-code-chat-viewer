<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <b>中文</b> ·
  <a href="README.ar.md">العربية</a>
</p>

# Claude Code Transcript Viewer

从 `~/.claude/projects/` 打开一次 Claude Code 会话，就能查看和搜索自己的消息、Claude 的回复和思考过程，还能看到工具调用、文件改动和子代理报告。会话可以导出为 Markdown，用来存档或交给其他 AI，导出时可以替换检测到的密钥和密码。查看器只有一个 HTML 文件，从 `file://` 打开就能离线使用，无需安装或启动服务器。会话记录始终留在本机。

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

Claude Code 将每次会话保存在 `~/.claude/projects/<project>/<session-uuid>.jsonl` 中，每行一条记录，可能是用户消息、模型回复、思考过程、工具调用（tool_use）、调用结果（tool_result）或附件（attachment）。直接翻文件很难跟上对话。内置命令 `/resume` 可以继续会话，`/export` 可以导出对话，这两个命令都不能用来逐条查看旧会话中的工具调用和内部记录。

用查看器打开 `.jsonl` 后，不同角色的记录用不同颜色区分。可以筛选记录，也可以展开或收起思考过程、工具调用和结果。

## 有何不同

- 打开 HTML 文件即可使用，无需安装。查看器不会启动服务器、监听端口或自动发送网络请求。
- 列表会标明子代理报告、上下文压缩、队列消息、被拒绝的工具调用和图片等记录。如果 Claude Code 的新版本引入了未知类型，统计栏会提示，打开「UI 状态」筛选项就能看到原始记录。
- 包裹命令的标记、钩子输出和自动通知单独显示，也不会计入你的消息数。
- 界面支持六种语言，阿拉伯语界面从右向左排列。记录中的文字保留原来的写法。

## 同类工具

下面这些工具都能读取同一批文件。表格依据各项目截至 2026 年 12 月的 README 和文档整理。

|  | 安装 | 运行方式 | 全部会话及跨会话搜索 | 实时更新 | 导出 | 导出时隐藏密钥 | 界面语言 |
|---|---|---|---|---|---|---|---|
| **本查看器** | 无需安装 | 浏览器中的页面，也可从 `file://` 打开 | 否：一次一个会话 | 否 | Markdown | 是，按模式识别（默认开启） | 6 种，阿拉伯语从右到左 |
| [claude-code-log](https://github.com/daaain/claude-code-log) | `uvx`（Python） | 命令行和终端界面 → HTML 和 Markdown 文件；本地服务器用于搜索 | 是 | 是 | HTML、Markdown、JSON | 未说明 | 未说明 |
| [claude-history](https://github.com/raine/claude-history) | 安装脚本、Homebrew、cargo | 终端界面 | 是，模糊搜索和语义搜索 | 可选：后台服务每 5–20 分钟重建索引 | 文件、剪贴板 | 未说明 | 未说明 |
| [Omnilogue](https://github.com/jhlee0409/omnilogue) | 桌面应用 | 应用；可选本地服务器 | 是，也支持其他编程助手 | 是 | HTML、JSON | 未说明 | 5 种 |
| [claude-code-transcripts](https://github.com/simonw/claude-code-transcripts) | `uvx`（Python） | 命令行 → HTML 页面、Gist | 会话列表、全部存档 | 未说明 | HTML、Gist | 未说明 | 未说明 |
| `claude --resume`、`/export` | 内置 | Claude Code 内部 | 跨项目选择会话 | — | 纯文本 | 未说明 | — |

如果要同时浏览和搜索所有会话，可以使用 claude-code-log、claude-history 或 Omnilogue。其中 claude-code-log 和 Omnilogue 都支持实时更新。Omnilogue 和 claude-history 也支持其他编程助手，claude-code-log 对其他助手的支持还在试验阶段。要继续某次会话，可以用 `--resume`、claude-history、Omnilogue 或 claude-code-log 的终端界面。

在不能或不想安装软件的电脑上，用这个查看器只需一个文件或链接，换台电脑也能打开。它适合仔细读完一次会话：每条记录都有类型标记，未知类型也会保留。要把会话交给其他 AI，可以在导出 Markdown 时替换检测到的密钥。

## 显示的内容

- **user**：蓝色，表示用户自己发出的消息。
- **assistant**：绿色，表示 Claude 的文字回复。
- **thinking**：紫色，记录模型的扩展思考过程，默认折叠。
- **tool_use**：琥珀色，显示工具调用和参数预览。
- **tool_result**：青色，显示工具返回的结果；出错时用红色标记。
- **meta / task-note**：黄色，表示系统添加的内容和子代理发出的 `<task-notification>`。
- **问答**：一次 `AskUserQuestion` 调用和用户的回答放在同一张卡片上。
- **子代理报告**：最终报告（`↩ report`）带有任务名称。后台子代理结束时，还会显示 token 数、耗时和工具调用次数。
- **hooks**：记录钩子的运行和报错，有单独的筛选项，默认关闭。
- **上下文压缩**：分隔线标出压缩前后的 token 数，压缩摘要默认折叠。
- **图片**：展开记录时才显示其中保存的截图和 PDF 页面。
- **system / attachment / ui-state**：这类内部记录默认隐藏。对于 CLI 每轮都写入的值，如会话标题和权限模式，只有值发生变化时才会显示。

每条记录单独占一行，左侧用色条标记角色。整个列表采用日志排版，没有聊天气泡。

<p align="center">
  <img src="screenshot.png" alt="截图" width="900" />
</p>

## 如何打开

- 最简单的方式是从[最新版本](https://github.com/hitmman55/claude-code-transcript-viewer/releases/latest)下载独立的 HTML 文件，双击打开。下载后随时可以离线使用。
- 如果要修改代码，请克隆仓库。保留 `index.html` 和同目录下的 `lib/` 文件夹。
- 也可以直接访问 <https://hitmman55.github.io/claude-code-transcript-viewer/>，无需另行下载。

打开页面后，选择一个 `.jsonl` 文件，或把文件拖到页面上。在线版还可以点击「试用示例」查看样例会话。

Claude Code 的记录位于：

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

Claude Code 会把工作目录路径中除字母和数字以外的每个字符都换成 `-`，得到 `<project-slug>`。例如，`/home/user/my_proj` 对应 `-home-user-my-proj`。

### Claude Code 运行在服务器上

如果 Claude Code 跑在远程 Linux 服务器上，而你用 Mac 或 Windows 笔记本阅读记录，浏览器无法直接读取服务器上的文件。可以挂载远程目录，也可以把文件复制到本机。

- 通过 SFTP 将远程目录挂载为磁盘。Windows 上可以用 RaiDrive 或 SSHFS-Win，Mac 和 Windows 上可以用 Mountain Duck，Mac 和 Linux 上可以用 `sshfs`。挂载后，像打开本地文件一样选择会话记录即可。
- 复制文件时，Mac 或 Linux 上可以运行 `rsync -a user@host:~/.claude/projects/ ~/claude-projects/`，再次执行只会同步有变化的部分。Windows 上可以用 `scp -r user@host:~/.claude/projects/<project-slug> .`，或通过 Termius、WinSCP 等 SSH 客户端的文件面板复制。断开连接后也能阅读副本。

## 功能

### 如何加载文件

- 用浏览器的文件选择框打开 `.jsonl` 文件。
- 把文件拖到页面任意位置，虚线框会标出可放置的区域。拖入文件夹或其他非文件内容时，页面会拒绝接收。
- 在线打开页面、尚未载入会话时，点击「试用示例」可加载自带的 `demo.jsonl`，查看几种主要的记录类型。

### 阅读体验

打开顶栏的「阅读模式」，可以快速浏览对话或把对话展示给别人。列表保留你的消息（包括 `/compact` 及其参数）、Claude 的文字回复、问答卡片、子代理报告和上下文压缩分隔线。思考过程、工具调用和内部记录会隐藏。

按 `/` 跳到搜索框。搜索支持各种文字，词序不限，用引号括起来的短语（如 `"a phrase"`）则按原样匹配。Enter 跳到下一处，Shift+Enter 返回上一处。光标在搜索框外时也可以用 `n` 和 `N`。若匹配项尚未加载，列表会一直加载到该条记录。按 Esc 清空搜索。「只看我的」将搜索范围限于你自己的消息。搜索只覆盖通过当前筛选且能在列表中显示的文字，每条消息最多 20000 个字符，工具结果等内部记录最多 5000 个字符。

勾选「工具」会显示每次调用。取消勾选后，两条消息之间连续的调用会合并成一行，例如 `🔧 6 · Read ×3 · Bash ×2 · Grep`。阅读模式下连这行也会隐藏。

每条记录顶部的 `📋` 可以复制当前显示的文本。复制成功后会显示 `✓`，持续 1.2 秒。查看器使用 `navigator.clipboard.writeText`，在 `document.execCommand` 下需要时改用 `file://`。

统计栏和列表按同一套规则区分用户消息和模型回复。工具输出、包裹命令的标记和通知都不计入你的消息数。`--resume` 之后出现的重复记录会合并，API 请求日志会跳过（CLI 2.1.300+）。统计栏用 `Token ↑输入 ↓输出` 显示本次会话的 token 总量，每条 API 消息只计一次。输入量包括缓存读写。子代理有各自独立的会话记录。

统计栏还会统计损坏的行和主动隐藏的记录。将鼠标移到 `已隐藏 N` 上可查看隐藏原因，包括标题等值重复、队列消息已送达、提醒为空、`/compact` 回显，以及内部记录没有可读内容。`? N 种新记录类型` 表示有当前版本无法识别的记录类型或内容块，悬停即可查看清单。勾选「UI 状态」后，仍然可以查看这些记录的原始 JSON。

- 统计栏旁的 `📋 claude --resume` 会复制 `cd '<project dir>' && claude --resume <session id>`，可以直接粘贴到终端。子代理记录中没有这个按钮。如果路径或会话 ID 包含 shell 可能误解的字符，按钮也会隐藏。
- `Edit` 和 `Write` 的结果会用颜色标出改动。差异来自 Claude Code 随结果保存的补丁，标题中会显示 `+N −M`。
- `TaskCreate` 和 `TaskUpdate` 的任务卡片格式为 `#7 → completed · 主题`。同一会话中的任务编号可能重新开始，因此卡片取最近一次以该编号创建任务时的主题。
- 已知工具会显示图标和名称，如 `📖 Read file`、`🖥️ Shell` 和 `📝 Edit file`。未知工具和 MCP 工具显示为 `🔧 {raw_name}`。
- 主题默认跟随系统的 `prefers-color-scheme`。点击太阳或月亮按钮可以手动选定主题，之后打开其他会话也会沿用。
- 顶栏可选择 English、Русский、Español、Français、中文或 العربية。阿拉伯语界面从右向左显示。查看器会记住语言选择。切换语言后，已加载的记录、展开的内容和屏幕顶部的那条记录都会保留。

### 导出为 Markdown

打开会话后，点击顶栏 `📋 claude --resume` 旁的「⬇ 导出」。导出窗口有与列表上方相同的六个筛选框，名称也相同，另有「阅读模式」。窗口最初沿用列表的选项，在这里更改只影响导出。

文件开头列出项目、分支、日期、会话 ID、继续会话的命令、导出的记录类型和数量（「记录：N / M」）。读取时跳过了什么、哪些记录导出失败，也会写在这里。后面是对话正文，屏幕上被截短的文字也会完整导出。你的消息和 Claude 的回复保留 Markdown 格式。思考过程、工具调用和结果放在可展开的 `<details>` 中，工具输出和 JSON 放在代码块中。图片只保留说明文字。标签使用当前界面语言。勾选对应筛选项后，未知类型的记录会以原始 JSON 导出。

「将导出的记录：N / M」后面是预估的 token 数和文件大小。查看器会统计疑似密钥或密码的位置，依据是常见的密钥格式，以及 `token=` 或 `password=` 后面是否跟着较长的值。点击「显示」可以查看已遮盖敏感字符的清单。「替换为 [已隐藏]」默认勾选，对「下载 .md」和「复制」都生效。分享前请通读一遍文件。按特征匹配有时会误报普通文本，也可能漏掉格式特殊的密钥或密码。

文件直接在浏览器内生成，无需上传。「下载 .md」将文件保存到本地，通过 `file://` 打开时也能使用。「复制」则将内容写入剪贴板。

### 性能与安全

- 查看器通过 `file.stream()` 和 `TextDecoderStream` 分段读取 `.jsonl`，无需把整个文件读成一个字符串。
- 每条记录都设置了 `content-visibility: auto`。即使列表有数千条记录，浏览器也可以跳过屏幕外条目的布局和绘制。
- 每批显示 500 条记录。点击列表下方的「加载更多 N 条(剩余 M)」可以查看下一批。
- 六个筛选项分别是「思考」「工具」「结果」「系统 / 元」「钩子」和「UI 状态」。每个筛选项只切换容器上的一个 CSS 类，无需重新渲染列表。
- 为防止 XSS，查看器先对每个文本块做 HTML 转义，再解析 Markdown。记录中的原始 HTML 不会进入 DOM，因此运行时无需额外清理 DOM。Markdown 图片按普通文本显示，不会下载。链接只允许 `http(s)`，打开时使用 `rel="noopener noreferrer nofollow"`。
- 正文最多显示 20000 个字符，内部记录最多显示 5000 个字符。`📋` 只复制当前显示的部分，避免一次点击就把几 MB 的文本写入剪贴板。需要全文时再点 `⤢`。
- 被截短的记录旁有 `⤢`（「查看全文」）。点击后会在列表上方打开面板，原列表的高度不变。面板可以显示纯文本、Markdown 或记录的原始 JSON，并提供「全部复制」和「保存文件」。
- 如果 `.json` 文件中是普通的 JSON 数组或对象，查看器也能将其解析成记录列表。

## 浏览器要求

- Chrome / Edge 85+
- Firefox 105+
- Safari 15.4+

`content-visibility: auto`（Firefox 125+、Safari 18+）用于加快大文件的滚动速度。浏览器不支持这一属性时，各项功能仍可使用，只是滚动会慢一些。

## 依赖

仓库只有一个依赖，已放在 `lib/` 目录中。

- [marked](https://github.com/markedjs/marked) 用于将 Markdown 转成 HTML（约 35 KB）。

克隆后可直接离线运行，不依赖 CDN，也无需做子资源完整性校验（Subresource Integrity）。

## 会话记录中的个人信息

分享 `.jsonl` 文件或查看器截图前，请先检查其中有哪些个人信息。

- 所有消息、思考过程和工具输出，包括文件内容和命令输出，其中可能有密钥、访问令牌或密码。
- 绝对路径、用户名、工作目录和 Git 分支，每条记录都会重复写入。
- 账户邮箱、完整的系统提示词和 `CLAUDE.md` 文件的内容。此类记录默认由「系统 / 元」和「UI 状态」筛选项隐藏。单行摘要只显示数量，展开后就能看到完整内容。
- 会话中保存的截图和读取过的 PDF 页面。
- 完整的 API 请求日志（`api-request*` 行，CLI 2.1.300+），最多可占文件的一半。查看器会跳过这些行，分享原文件时它们仍在其中。

过大的工具输出由 Claude Code 单独保存在会话文件旁的 `<session>/tool-results/` 目录。查看器只显示路径和约 2 KB 的预览。

## 隐私

会话记录只在本机浏览器中处理。查看器不会自动发送网络请求，也不使用 CDN、网站分析服务或远程字体。Markdown 图片的 URL 会以普通文本显示，浏览器不会据此下载图片。以 base64 保存在记录中的图片直接从文件读取。外部链接仅限 `http(s)`，只有点击时才会在新标签页中打开，并带有 `rel="noopener noreferrer nofollow"`。

## 已知限制

- 文件按流读取，读到的记录仍会留在内存中。在 Chromium 中实测，一个 200 MB 的文件（30000 条记录）约 3 秒打开，占用约 170 MB 内存，不计读取时跳过的 API 请求日志。加载全部分块（12000 个条目）约需 40 秒，占用约 1 GB 浏览器内存，每一批的渲染时间都比上一批长。目前还没有实现只渲染可见条目的列表，也不支持几个 GB 大小的文件。
- 导出格式只有 Markdown。导出会按选定的筛选条件处理整个会话，不能只选其中一段。子代理报告保留在原来的位置，文件中不含子代理的完整会话记录。要单独保存一条记录，可以点击 `⤢`，再选「保存文件」。
- 为了减少依赖，代码块没有语法高亮。
- 编辑一条消息并重新发送后，两条消息都会显示。目前还不能以树形查看对话分支。
- 内部记录使用原始类型名称作为标签，例如 `hook_success`，新类型无需另外翻译。

## 开发

查看器的代码都在一个 HTML 文件里，可以直接修改。样式在 `<style>` 中，逻辑在 `<script>` 中，翻译在脚本开头的 `I18N` 对象里。

不用浏览器就能检查语法、运行测试（无需安装任何东西）：

```bash
node scripts/check-syntax.mjs  # syntax of the inline script
node --test test/*.test.mjs    # unit tests
```

脚本的 `triage` 和 `rules` 两部分负责记录分类和各类型的显示规则，都不依赖 DOM。每一部分用 `// ===== <name> =====` 和 `// ===== end <name> =====` 标出边界。测试会从 `index.html` 中提取这两部分，在 Node 中运行。支持一种新记录通常只需在规则表里加一项。

推送 `v*` 标签后，`.github/workflows/release.yml` 会构建发布版本。发布说明先列出 `CHANGELOG.md` 中对应版本的条目，再附上其他界面语言的译文。`ru`、`es`、`fr`、`zh`、`ar` 的译文分别放在 `release-notes/v<version>/<lang>.md` 中，条目与 CHANGELOG 一致，界面名称以该语言的实际显示为准。每种语言还有共用的页脚 `release-notes/footer/<lang>.md`。缺少译文会导致发布失败。创建标签前请运行 `node --test test/*.test.mjs`，检查 CHANGELOG 中最新版本的译文是否齐全。发布流程在标签推送后才会运行这些测试。

## 许可证

项目采用 [Unlicense](LICENSE)，属于公有领域，可以自由使用，无需署名。
