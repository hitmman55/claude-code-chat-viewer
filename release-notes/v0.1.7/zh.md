查看器换了名字，启动页现在也会提示到哪里找会话记录。

### 新增

- 打开会话前，页面会提示如何在文件选择窗口中找到 `.claude` 文件夹。这个文件夹在 Mac 和 Linux 上默认隐藏，按 `Cmd+Shift+.`（Mac）或 `Ctrl+H`（Linux）即可显示。在 Windows 上，直接输入文件夹路径即可。
- 现在把页面链接发到聊天或帖子里，会显示带图的预览卡片。页面为此添加了 Open Graph 和 Twitter Cards 标签。

### 变更

- **项目更名**：新名称为 claude-code-transcript-viewer（Claude Code Transcript Viewer）。GitHub 会自动将原有的仓库和版本发布链接转到新地址。在线演示已迁至 <https://hitmman55.github.io/claude-code-transcript-viewer/>，旧演示地址已无法访问。每个版本发布的文件现在名为 `claude-code-transcript-viewer-<version>.html`。
- 在内置示例中，现在可以看到文件修改前后的差异。示例中的 `Edit` 调用结果包含了 Claude Code 随结果保存的补丁。
- 六种语言的 README 都改用了更直白的说法。每份 README 都有简短的介绍、13 秒的查看器演示，以及与其他工具的对比，也说明了其他工具在哪些方面做得更好。

### 修复

- 阿拉伯语界面启动页上的路径和快捷键现在会从左向右显示。
