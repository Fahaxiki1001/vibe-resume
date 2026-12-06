# VibeResume · Vibe 简历

由 [fahaxiki](https://github.com/Fahaxiki1001) 维护。

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](package.json)
[![HTML to PDF](https://img.shields.io/badge/HTML_to_PDF-Chromium-2563eb)](scripts/export-pdf.mjs)
[![AI Skill](https://img.shields.io/badge/AI-Skill_ready-7c3aed)](skills/vibe-resume-editor/SKILL.md)

> 告诉 AI 你的经历和排版要求，把简历维护成可编辑的网页，再导出为 A4 / A3 PDF。

VibeResume 是一个支持 AI 编辑的 HTML/CSS 简历模板仓库。推荐使用 **Classic 通用模板**：将资料保存在 JSON 中，保留左侧校徽 SVG、居中个人信息、右侧证件照，以及带公司 SVG Logo 的实习标题栏；同一份资料可以分别生成 A4、A3 简历。

你可以直接修改资料，也可以通过配套的 `vibe-resume-editor` Skill，让 AI 根据真实经历和目标岗位调整内容、排版并检查导出结果。

[快速开始](#快速开始) · [制作自己的简历](#制作自己的简历) · [使用 AI 编辑](#使用-ai-编辑) · [模板说明](templates/classic/README.md) · [English](#english)

## 模板预览

<p align="center">
  <img src="templates/classic/preview-A4.png" alt="Classic A4 简历：左侧校徽、居中姓名、右侧证件照和带 SVG Logo 的实习标题栏" width="45%" />
  <img src="templates/classic/preview-A3.png" alt="Classic A3 简历：与 A4 共用资料，单独设置字号和间距" width="45%" />
</p>

<p align="center">左：A4（清华大学校徽） · 右：A3（北京大学校徽）。图片采用相近展示宽度，实际纸张尺寸不同。</p>

[查看 A4 示例 PDF](export/vibe-resume-classic-A4.pdf) · [查看 A3 示例 PDF](export/vibe-resume-classic-A3.pdf) · [查看 HTML 源文件](templates/classic/index.html)

公开示例的人物与经历均为虚构。Classic 的 A4 示例展示清华大学校徽，A3 展示北京大学校徽；两段实习分别使用字节跳动、腾讯 Logo，证件照为 AI 生成头像。素材均可替换，来源见 [素材说明](templates/classic/assets/SOURCES.md)。

## 主要功能

- **A4 / A3 分别排版**：Classic 提供 210 × 297 mm 和 297 × 420 mm 纸张配置，分别设置字号、页边距、行距和图片尺寸。
- **完整视觉结构**：校徽、证件照、蓝色章节线、公司 Logo、部门、岗位与日期均有明确位置，各条经历使用相同的列布局。
- **资料与样式分离**：JSON 保存内容，CSS 控制排版；可调整章节顺序、经历、项目、技能和本地素材。
- **按纸张配置分页**：同一份资料可以设置为一页 A3、多页 A4，分页点由章节配置决定。
- **脚本导出 PDF**：Chromium 使用网页的 `screen` 布局；Classic 导出时检查图片加载、页面溢出和 PDF 文字绘制指令。
- **配套 AI Skill**：包含项目专用的编辑、导出和检查流程，支持根据目标岗位迭代简历。

## 快速开始

### 1. 准备环境

下载或克隆本仓库后，在仓库根目录执行。需要 **Node.js 18+** 和 **Chrome / Chromium**；安装项目依赖不会自动下载浏览器。

~~~bash
npm ci
~~~

如果本机没有可用浏览器，可以安装与项目 Playwright 依赖匹配的 Chromium：

~~~bash
npx playwright-core install chromium
~~~

### 2. 生成 A4 / A3 示例

~~~bash
npm run demo:classic:a4
npm run demo:classic:a3
~~~

| 纸张 | 网页预览 | 导出 PDF |
| --- | --- | --- |
| A4 | `output/classic-A4.html` | `output/pdf/classic-A4.pdf` |
| A3 | `output/classic-A3.html` | `output/pdf/classic-A3.pdf` |

直接用浏览器打开生成的 HTML 即可预览。也可在安装 Python 3 后运行本地服务：

~~~bash
npm run preview
~~~

然后打开 [Classic 模板预览](http://localhost:4173/templates/classic/)。

**正式 PDF 请通过项目脚本导出。** 浏览器“打印 / 另存为 PDF”会采用不同的打印设置，可能与网页预览不一致。

## 制作自己的简历

### 1. 复制资料与示例素材

下面的命令适用于 macOS / Linux shell。将个人资料放在默认被 Git 忽略的 `private/`，导出文件放在 `output/`。

~~~bash
mkdir -p private/assets
cp templates/classic/example.json private/resume.json
cp templates/classic/assets/* private/assets/
~~~

这样复制后，JSON 中已有的 `assets/...` 路径仍然有效。接着替换个人资料、照片、校徽和公司 Logo。

### 2. 修改资料

以 [example.json](templates/classic/example.json) 为完整示例，主要修改：

| 配置 | 修改内容 |
| --- | --- |
| `profile.name`、`headline`、`contacts` | 姓名、岗位意向和联系方式 |
| `profile.emblem`、`profile.photo` | 校徽 SVG 与证件照路径；照片可用 JPG / PNG，素材路径支持 A4/A3 映射 |
| `profile.emblemAdjust`、`photoPosition` | 校徽留白与照片裁切位置 |
| `sections` | 教育、实习、项目、技能等章节及显示顺序 |
| 实习条目的 `logo`、`company`、`department`、`role`、`period` | 公司 SVG Logo、公司名、部门、岗位和日期 |
| `density` | `comfortable` 或 `compact` 两种间距配置 |
| `pageBreaks` | A4、A3 各自的分页点 |

素材路径相对于 **JSON 所在目录**。例如 `private/resume.json` 中的 `assets/photo.jpg` 对应 `private/assets/photo.jpg`。示例按 A4/A3 切换校徽和教育条目的校名；制作真实简历时，将 `profile.emblem` 和教育条目的 `school` 改为普通字符串，即可在两种纸张中使用同一所真实学校。详见模板说明。

实习标题栏保留公司 Logo 槽位和部门位置，修改文字或留空可选字段时仍使用统一列布局。教育背景默认显示学校、专业、学历、时间四列。

### 3. 生成和导出

~~~bash
# A4
npm run resume:create -- --data private/resume.json --paper A4 --output output/my-resume-A4.html
./export-pdf.sh output/pdf/my-resume-A4.pdf output/my-resume-A4.html

# A3
npm run resume:create -- --data private/resume.json --paper A3 --output output/my-resume-A3.html
./export-pdf.sh output/pdf/my-resume-A3.pdf output/my-resume-A3.html
~~~

Windows 或不使用 shell 脚本时，可直接执行导出器：

~~~bash
node scripts/export-pdf.mjs output/pdf/my-resume-A4.pdf output/my-resume-A4.html
~~~

需要在“项目经历”之前分页时，将对应章节的 `id` 加入配置，例如：

~~~json
"pageBreaks": { "A4": ["projects"], "A3": [] }
~~~

这表示 A4 的项目章节从下一页开始，A3 保持连续排版。内容超过一页时，优先精简表达、调整密度或设置分页。生成器保留全部输入内容，超出固定页面时导出器会报错。

完整字段、SVG 校准和分页说明见 [Classic 模板文档](templates/classic/README.md)。

## 使用 AI 编辑

在 AI 工具中打开本仓库，并提供真实经历、目标岗位、纸张大小与页数要求。配套 Skill 可以安装到 Codex：

~~~bash
mkdir -p ~/.codex/skills
cp -R skills/vibe-resume-editor ~/.codex/skills/
~~~

Skill 与本仓库配套使用；模板、脚本及依赖仍需保留。其他支持文件编辑的 AI 工具，也可以阅读 [SKILL.md](skills/vibe-resume-editor/SKILL.md) 作为项目说明。

示例请求：

~~~text
使用 vibe-resume-editor，根据我提供的经历制作 AI 应用开发实习简历。
使用 Classic 模板，保留左侧校徽 SVG、右侧证件照和公司 SVG Logo。
把资料保存在 private/resume.json，导出 A4 和 A3 两个版本。
A4 优先一页；放不下时先给出精简建议，不要编造经历或自动缩小整页。
~~~

后续可以继续要求调整章节顺序、修改岗位表达、替换素材或微调排版。Classic 的内容修改应保存在 JSON 中，再重新生成 HTML；直接修改生成的 HTML 会在下次生成时被覆盖。

## 常见问题

**找不到 Chrome / Chromium**

先安装浏览器，或通过 `CHROME_PATH` 指定可执行文件。例如在 macOS / Linux shell 中：

~~~bash
CHROME_PATH=/path/to/chrome npm run demo:classic:a4
~~~

**PDF 缺少正文文字，或浏览器在受限环境中无法启动**

优先选择与项目 Playwright 版本匹配的 Chromium；如曾设置 `CHROME_PATH`，检查它是否指向了其他浏览器版本。导出器会检查文字绘制指令，发现异常时删除无效 PDF 并报错。浏览器权限错误需要在允许启动浏览器的本机终端或执行环境中处理。

**换一台电脑后字体或换行不同**

Classic 中文优先使用系统楷体，英文使用 Times New Roman。字体可用性会影响字形、换行和内容高度；跨系统使用时，需要安装可授权使用的字体或修改 CSS 字体栈，并重新检查 PDF。目前示例在 macOS 上完成导出和视觉检查。

**照片或 Logo 没显示**

检查 JSON 中的本地路径、文件名大小写，以及复制 JSON 后素材路径是否仍正确。校徽、公司 Logo 推荐使用 SVG；公司 Logo 保持透明与原始比例。真实品牌素材可以来自自己核实并下载的公司官方品牌库或 [Iconfont](https://www.iconfont.cn/)；AI 产品图标可参考 [LobeHub Icons](https://lobehub.com/icons)。

**能否只把 HTML 发给别人**

HTML 依赖公共 CSS 和本地素材，分享源文件时需一起保留相关文件。导出的 PDF 可以独立分享。

## 目录结构

~~~text
templates/classic/             # 推荐的 A4 / A3 通用模板、资料示例和预览图
scripts/create-resume.mjs      # 从 JSON 生成 Classic HTML
scripts/export-pdf.mjs         # Chromium PDF 导出与基础检查
scripts/lib/classic-resume.mjs # Classic HTML 生成逻辑
scripts/package-release.mjs    # 仅复制公开发布所需文件
skills/vibe-resume-editor/     # 配套 AI Skill
export/                       # 允许提交的公开示例 PDF
test/                         # 自动化测试
private/                      # 本地个人资料与素材，Git 忽略
output/                       # 本地生成文件，Git 忽略
~~~

## 发布与贡献

仓库公开内容应保留模拟资料。个人简历、证件照、联系方式和导出文件放入 `private/`、`output/` 等忽略目录；提交前用 `git status --short` 检查实际文件列表。`.gitignore` 不会移除已经跟踪的文件或历史提交中的内容。

公开演示 PDF 使用 `export/` 中明确允许提交的文件名，预览图放在模板目录，GitHub 页面中的图片和链接可以直接读取仓库文件。

需要准备独立的 GitHub 发布目录时运行：

~~~bash
npm run release:prepare
~~~

输出 `release/vibe-resume/`，只包含当前模板、脚本、文档、公开示例和必要许可；省略开发仓库的 Git 历史、本地个人资料、临时输出与依赖目录。目标已存在时会停止，可通过 `npm run release:prepare -- --output release/another-copy` 指定新目录。

进入该发布目录后，可以创建自己的新 Git 仓库。提交作者由本机 Git 配置决定；原有许可证和第三方素材来源仍保留在源码中。

欢迎改进模板、文档和导出逻辑。修改代码后运行：

~~~bash
npm test
~~~

涉及排版时，请同时导出 A4 / A3，检查实际页数、图片、上下对齐、文字完整性和每页留白。自动化测试覆盖资料生成、分页配置、HTML 转义和 PDF 文字检查等逻辑。

## 示例与素材说明

- 公开模板中的人物、联系方式、教育与实习经历、项目、日期和技能均为模拟内容。清华大学、北京大学、字节跳动、腾讯等真实名称及标识仅作版式演示，不表示实际就读、任职或机构背书。
- Classic 保留可替换的校徽、证件照和公司 Logo。示例头像为 AI 生成图像；校徽与公司 Logo 的出处及上游许可证见 [素材说明](templates/classic/assets/SOURCES.md)。
## License

[MIT](LICENSE)。保留上游版权声明；本版本由 fahaxiki 维护。第三方校徽、Logo 和素材遵循各自的授权与使用条件。

## English

VibeResume is an AI-editable HTML/CSS resume template repository. Its recommended **Classic** template generates A4 and A3 resumes from one JSON file, with separate typography and spacing presets for each paper size.

The layout keeps a left SVG school emblem, centered profile, right ID photo, and editable company SVG logos, departments, roles and dates. Page breaks are explicit and configurable per paper size.

~~~bash
npm ci
# If no compatible Chrome / Chromium is installed:
npx playwright-core install chromium
npm run demo:classic:a4
npm run demo:classic:a3
~~~

Generated files are written to `output/`. Copy `templates/classic/example.json` and its assets into `private/` to create a personal version, then generate HTML with `npm run resume:create` and export it through `scripts/export-pdf.mjs`.

See the [Classic documentation](templates/classic/README.md) and the bundled [AI Skill](skills/vibe-resume-editor/SKILL.md). Public examples contain fictional profiles and experience, with real institutional marks used for layout demonstration and an AI-generated portrait. The A4 demo uses Tsinghua University; A3 uses Peking University. Both show ByteDance and Tencent mock internships. See [asset sources](templates/classic/assets/SOURCES.md). Personal files and generated outputs belong in ignored directories. Chinese font availability varies by operating system; inspect exported PDFs after changing fonts or layout.
