# sbti-meme

`sbti-meme` 是一个按 Agent Skills 开放标准组织的娱乐型 Skill，用来把自述、聊天记录、人物观察或问答结果，压缩成一个荒诞幽默、反鸡汤风格的 `SBTI` 四字母梗人格结果。

它不是心理测量工具，也不提供医学或临床判断。它更适合内容创作、社交玩梗、产品原型、互动测试和 AI Agent 能力扩展。

![sbti-meme preview](./assets/repo-preview.svg)

## Features

- 生成 `SBTI` 风格四字母结果、中文别名和一句话总结
- 支持两种输入方式：快问快答、自述或聊天记录判型
- 支持多种输出形态：结果卡、结构化结果、社媒文案
- 内置稳定脚本，方便在不同 Agent、脚本链路和产品中复用
- 自带纯静态 H5 示例页，可直接打开、嵌入或部署

## Quick Start

### Clone the Repo

```bash
git clone git@github.com:hacker8-shawn/sbti.skill.git
cd sbti.skill
```

### Run the Script Directly

```powershell
python .\scripts\make_sbti.py --text "群里有人又开始说空话，我表面礼貌回复收到，实际上已经静音了。" --channel xiaohongshu
```

### Open the H5 Demo

直接打开：

```text
assets/h5-demo/index.html
```

## Folder Layout

```text
.
├─ SKILL.md
├─ README.md
├─ LICENSE
├─ scripts/
│  └─ make_sbti.py
├─ references/
│  ├─ templates.md
│  └─ types.md
├─ assets/
│  ├─ repo-preview.svg
│  └─ h5-demo/
│     ├─ index.html
│     ├─ styles.css
│     └─ app.js
└─ agents/
```

## How It Works

这个 Skill 把行为风格拆成四个维度：

- `S / P`：收着演 vs 破防演
- `B / J`：摆着活 vs 绞着活
- `T / D`：体面逃 vs 当场怼
- `I / O`：已读隐身 vs 输出过载

Agent 或脚本可以根据用户输入命中关键词、问答结果或上下文线索，产出类似 `SBTI`、`SJDO`、`PJTO` 这类结果，并进一步扩展成文案或页面输出。

## Installation

### 1. Install Into a Codex Skills Directory

把整个仓库目录复制到技能目录，例如：

```powershell
Copy-Item -Path .\sbti.skill -Destination "$HOME\.codex\skills\sbti-meme" -Recurse -Force
```

安装后可以在相关场景下自动加载，也可以手动使用 `$sbti-meme` 或 `/sbti-meme` 调用。

### 2. Install Into Any Agent Skills-Compatible Host

如果你的 Agent 宿主支持“文件夹型 Skill”或“目录型能力包”，直接保留当前目录结构并放入该宿主的 `skills/` 目录即可。

建议保留以下约定：

- `SKILL.md` 作为入口说明和触发定义
- `scripts/` 放稳定逻辑
- `references/` 放类型系统和模板
- `assets/` 放前端页面、模板、图像或其他可直接复用资产

如果宿主不支持自动发现，也可以在提示词或能力注册表中手动挂载这个目录。

### 3. Install as a Git Submodule or Monorepo Package

如果你在做一个多 Skill 的 Agent 工程，可以把它作为子模块或普通目录引入：

```bash
git submodule add git@github.com:hacker8-shawn/sbti.skill.git skills/sbti-meme
```

或者直接复制到项目内：

```text
my-agent-project/
└─ skills/
   └─ sbti-meme/
```

这种方式适合团队协作、统一版本管理和多 Agent 复用。

### 4. Use as a Local Python Utility

如果你不想先接入 Agent，也可以直接把它当脚本用：

```powershell
python .\scripts\make_sbti.py --text "朋友问我有没有事，我嘴上说没事，转头就消失。" --channel weibo
```

也支持从文件读取：

```powershell
python .\scripts\make_sbti.py --file .\sample.txt --channel douyin --format json
```

### 5. Deploy the H5 Demo to Static Hosting

`assets/h5-demo/` 是纯静态页面，不依赖构建工具。你可以直接部署到这些平台：

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- 任意静态文件服务器或对象存储 CDN

部署时把 `assets/h5-demo/` 作为站点根目录即可。

### 6. Reuse in a Frontend Project

如果你已经有现成的 Web 产品或前端工程，可以把 `assets/h5-demo/` 直接搬进去，再按需要改成 React、Vue、小程序或其他前端框架版本。

## Usage

### In an Agent

适合这些请求：

- “测一下我的 SBTI”
- “把这段聊天记录做成 SBTI 判型”
- “按这个结果写小红书文案”
- “帮我做一个反鸡汤人格测试玩法”

### In a Script Pipeline

适合这些场景：

- 你有一段用户文本，想稳定生成结果
- 你想把结果转成结构化 JSON
- 你想把它接进工作流、自动化或内容生成流程

命令示例：

```powershell
python .\scripts\make_sbti.py `
  --text "朋友问我有没有事，我嘴上说没事，转头就消失。" `
  --subject "TA" `
  --channel douyin `
  --format markdown
```

### In a Web Product or Interactive Prototype

直接使用 `assets/h5-demo/`：

- 双击 `index.html` 本地打开
- 嵌入到现有 Web 项目
- 改造成品牌化测试页、结果海报页、活动互动页
- 改写成 React、Vue、小程序或任何前端框架版本

## Platform-Specific Tips

### Codex

- 把目录放进技能目录
- 让 Agent 按场景自动触发
- 或通过 `$sbti-meme` / `/sbti-meme` 手动调用

### Python CLI

- 直接运行 `scripts/make_sbti.py`
- 适合批量处理文案、聊天记录、内容生成链路

### GitHub Pages

- 把 `assets/h5-demo/` 推到仓库并发布 Pages
- 适合做公开试玩页、产品概念验证页

### Vercel / Netlify / Cloudflare Pages

- 把 `assets/h5-demo/` 作为静态站点目录部署
- 适合快速演示、活动页面、运营落地页

### Team Repo / Monorepo

- 把仓库放在 `skills/` 或 `packages/skills/` 目录
- 适合和别的 Skill、脚本或前端模板一起管理

## Example Output

输入：

```text
群里有人又开始说空话，我表面礼貌回复收到，实际上已经静音了。能拖就拖，真到要兜底的时候还是会自己补完。被反复改需求会烦，但通常先维持体面，回头再写小作文复盘。
```

输出：

```text
你 的 SBTI 结果：SBTO 礼貌摆烂嘴替型
一句话：当面一切都好，回头小作文起飞。
```

## Safety

- 仅供娱乐，不是心理诊断
- 不把结果写成抑郁、人格障碍、创伤、ADHD 等临床判断
- 不建议把它当成对真人的严肃标签系统

## License

本项目采用 MIT License。详见 [LICENSE](./LICENSE)。
