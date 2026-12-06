# VibeResume · Vibe 简历

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](package.json)

用 AI 修改简历内容和排版，导出 A4 / A3 PDF。支持替换校徽、证件照、公司 Logo，以及调整章节和分页。

<p align="center">
  <img src="templates/classic/preview-A4.png" alt="A4 简历预览" width="45%" />
  <img src="templates/classic/preview-A3.png" alt="A3 简历预览" width="45%" />
</p>

[查看 A4 PDF](export/vibe-resume-classic-A4.pdf) · [查看 A3 PDF](export/vibe-resume-classic-A3.pdf)

## 怎么用它改简历

### 1. 下载并安装

需要 Node.js 18+。在终端执行：

```bash
git clone https://github.com/Fahaxiki1001/vibe-resume.git
cd vibe-resume
npm ci
```

本机没有 Chrome / Chromium 时，再安装导出所需的浏览器：

```bash
npx playwright-core install chromium
```

### 2. 把资料交给 AI

在 Codex、Claude Code 等支持本地文件编辑的 AI 工具中打开这个项目，提供：

- 现有简历或经历文本。
- 目标岗位，有 JD 的话一起提供。
- 证件照、学校校徽 SVG、公司 Logo（有就提供，没有可先用占位图）。

### 3. 复制这段提示词

```text
阅读 skills/vibe-resume-editor/SKILL.md，按当前模板帮我修改简历。

目标岗位：[填写岗位，或附上 JD]
纸张和页数：A4，一页

根据我提供的资料修改内容，突出与岗位相关的经历，不要编造信息。
把示例姓名、学校、公司和项目替换成我的真实资料。
保留左侧校徽、居中个人信息、右侧证件照和公司 Logo 的位置。
个人资料保存到 private/resume.json，素材放到 private/assets/。
生成 output/resume-A4.html，并用项目导出脚本生成 output/pdf/resume-A4.pdf。
导出后检查文字是否完整、上下是否对齐、是否仍为一页；放不下时先给出精简建议。
```

需要 A3 或两页时，直接修改提示词中的纸张、页数和输出文件名。

### 4. 预览，再告诉 AI 怎么改

用浏览器打开 `output/resume-A4.html`，查看导出的 `output/pdf/resume-A4.pdf`。可以继续说：

```text
把项目经历放到实习经历前面，重点突出 Agent 和 RAG，保持一页。
```

```text
只调整排版：两段实习的部门、岗位和日期上下对齐，正文行距稍微放松。
修改后重新生成 HTML 和 PDF。
```

以后更新经历或针对新岗位调整，继续修改同一份资料即可。

## 文件改哪里

| 文件 / 目录 | 用途 |
| --- | --- |
| `private/resume.json` | 你的姓名、教育、实习、项目和技能 |
| `private/assets/` | 你的照片、校徽和公司 Logo |
| [templates/classic/styles.css](templates/classic/styles.css) | 字号、颜色、间距和列宽 |
| `output/` | 生成的 HTML 和 PDF |

`private/` 和 `output/` 已加入 Git 忽略规则。内容修改应保存到 JSON；生成的 HTML 会在下次生成时被覆盖。

## 手动修改与导出

不使用 AI 时，可以复制示例后自行编辑。以下准备命令适用于 macOS / Linux：

```bash
mkdir -p private/assets
cp templates/classic/example.json private/resume.json
cp templates/classic/assets/* private/assets/
```

编辑 `private/resume.json`，替换示例资料和图片。**图片路径相对于 JSON 所在目录**；将校徽 `profile.emblem` 和教育条目的 `school` 改为自己的素材路径、校名字符串。

然后生成并导出：

```bash
npm run resume:create -- --data private/resume.json --paper A4 --output output/resume-A4.html
node scripts/export-pdf.mjs output/pdf/resume-A4.pdf output/resume-A4.html
```

生成 A3 时，将命令中的 `A4` 替换为 `A3`。最终 PDF 使用项目脚本导出；浏览器用于预览。

完整字段、密度和分页配置见 [模板说明](templates/classic/README.md)，数据示例见 [example.json](templates/classic/example.json)。

## 可选：安装 Codex Skill

在项目目录执行：

```bash
mkdir -p ~/.codex/skills
cp -R skills/vibe-resume-editor ~/.codex/skills/
```

安装后，可在项目中要求 AI 使用 `vibe-resume-editor` 修改简历。

[MIT License](LICENSE) · [示例素材来源](templates/classic/assets/SOURCES.md)
