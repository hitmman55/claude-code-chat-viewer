### 📥 下载

从下方资源（assets）中下载 **`claude-code-chat-viewer-v0.1.0.html`**。只有一个文件。在任意现代浏览器中双击即可打开。无需安装，无需构建，无需服务器，不用 CDN——从第一次打开起就能离线使用。

### 包含的内容

只打包了一个依赖：

- [marked](https://github.com/markedjs/marked) v12 —— markdown → HTML（~35 KB）

仅此而已。其余全部是原生（vanilla）HTML / CSS / JS。文件总大小：~76 KB。

### 功能

- 🖱️ 把任意 `.jsonl` 文件**拖放**到页面上即可打开
- 📖 **阅读模式**——隐藏工具调用带来的干扰，只保留用户和助手的消息
- 📋 每个条目中都有**逐条消息复制**按钮
- 🔧 **友好的工具名称**——`📝 Edit file`、`🖥️ Shell`、`📖 Read file`…
- 🎨 **自动浅色/深色主题**，跟随操作系统，也可以手动切换
- 🌐 **六种界面语言**——English、Русский、Español、Français、中文、العربية（阿拉伯语使用 RTL）
- 🔒 **零网络请求**——Markdown 图片被中和，外部链接仅在点击时打开
- ⚡ **虚拟化渲染**——能应付超过 10 000 条记录的会话记录
- 🎁 手头没有 JSONL 文件时，空白的初始界面里就有**试用示例**按钮

### 隐私

查看器不会自动发起任何网络请求。你的会话记录留在你自己的电脑上。会话记录中的 Markdown 图片以惰性文本显示（从不下载）。外部链接使用 `rel="noopener noreferrer nofollow"`，只在点击时打开。

### 会话记录在哪里

```
~/.claude/projects/<project-slug>/<session-uuid>.jsonl
```

其中 `<project-slug>` 是把你的工作目录中除字母和数字以外的所有字符都替换为 `-` 后得到的名称。

完整文档：[README](https://github.com/hitmman55/claude-code-chat-viewer#claude-code-chat-viewer) · 在线演示：<https://hitmman55.github.io/claude-code-chat-viewer/>
