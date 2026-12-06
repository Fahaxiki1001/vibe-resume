# Classic · 校徽与证件照通用简历模板

通用简历版式：左上校徽 SVG、居中个人信息、右上证件照；中文楷体与 Times New Roman、蓝色章节标题、细分隔线和带公司 SVG Logo 的浅蓝经历标题条。公开示例中，A4 使用清华大学校徽与校名，A3 使用北京大学校徽与校名，两段模拟实习分别展示字节跳动、腾讯 Logo，证件照使用 AI 生成头像。人物与经历均为模拟内容，不引用个人简历或私人照片。素材出处见 [assets/SOURCES.md](assets/SOURCES.md)。

## 预览和导出

在仓库根目录执行：

```bash
npm install
npm run resume:create
npm run export:pdf:classic
```

直接打开 `templates/classic/index.html` 预览。默认示例为一页 A4，正式 PDF 为 `export/vibe-resume-classic-A4.pdf`。

生成两种尺寸的演示 HTML 和 PDF：

```bash
npm run demo:classic:a4
npm run demo:classic:a3
```

输出分别位于 `output/classic-A4.html`、`output/classic-A3.html` 和 `output/pdf/classic-A4.pdf`、`output/pdf/classic-A3.pdf`。

## 制作自己的简历

复制 `example.json` 到自己的资料目录，修改内容和素材路径。示例背景与素材来源统一在仓库文档中说明，简历页面保持完整的正式排版。

```bash
mkdir -p output/my-resume
cp templates/classic/example.json output/my-resume/resume.json
```

**素材路径相对于 JSON 文件所在目录**，移动 JSON 后需要修改 `profile.emblem`、`profile.photo`（以及可选的公司 `logo`）指向实际本地文件，或将示例素材目录一并复制。例如从 `output/my-resume/` 引用仓库里的素材，路径为 `../../templates/classic/assets/tsinghua.svg`。校徽使用 SVG，证件照可以使用 JPG / PNG。

示例支持按纸张切换素材：`profile.emblem` 可写为 `{ "A4": "assets/tsinghua.svg", "A3": "assets/pku.svg" }`，教育条目的 `school` 同样可写为 `{ "A4": "清华大学", "A3": "北京大学" }`。用于真实简历时，改为普通字符串即可让两种纸张使用同一真实学校和校徽；照片及公司 Logo 路径也支持普通字符串或 A4/A3 映射。

```bash
npm run resume:create -- --data output/my-resume/resume.json --paper A4 --output output/my-A4.html
./export-pdf.sh output/pdf/my-A4.pdf output/my-A4.html

npm run resume:create -- --data output/my-resume/resume.json --paper A3 --output output/my-A3.html
./export-pdf.sh output/pdf/my-A3.pdf output/my-A3.html
```

生成器的 `--data`、`--output` 路径相对于当前工作目录；导出脚本的两个位置参数相对于仓库根目录，也可以使用绝对路径。HTML 引用公共 CSS 与本地素材，移动或分享时需要一起保留仓库和素材；PDF 可以单独分享。

## 数据结构

以 `example.json` 为完整示例。所有文本按纯文本转义，不执行 HTML。

| 字段 | 含义 |
| --- | --- |
| `profile.name` / `headline` / `contacts` | 姓名、岗位意向、联系方式字符串数组 |
| `profile.emblem` / `photo` | 本地校徽和证件照路径；保留左上和右上锚点 |
| `profile.emblemAdjust` | `scale` 为显示倍率；`x` / `y` 为 CSS px 偏移，仅调整校徽框内的图形 |
| `profile.photoPosition` | 照片裁切位置，如 `center top` 或 `center 17%` |
| `density` | `comfortable`（默认宽松间距）或 `compact`（紧凑间距） |
| `sections` | 按显示顺序排列的章节，每个章节有唯一 `id`、`type`、`title`、`items` |
| `pageBreaks` | 按纸张设置显式分页，例如 `{ "A4": ["projects"], "A3": [] }` |

章节支持：

- `education`：默认显示 `school`、`major`、`degree`、`period` 四列。可选 `detail` 用于成绩等补充信息；仅在该章节存在非空 `detail` 时显示额外一列，未填写时不占空位。
- `experience`：每项包含 `company`、`role`、`period`、`bullets`，可选 `department`、`summary` 和本地 `logo`。标题栏固定为公司（含 SVG Logo 槽位）/ 部门 / 岗位 / 时间四列；未填部门或 Logo 时保留位置，各条经历上下对齐。示例展示字节跳动和腾讯；替换 JSON 对应字段即可分别修改公司、部门、岗位及 Logo。Logo 透明直贴标题栏，保持比例，不拉伸。
- `projects`：每项包含 `name`、`period`、`bullets`，可选 `summary`、`stack`。
- `list`：技能、奖项、校园经历等通用列表。`items` 为字符串或 `{ "label": "主题", "text": "描述" }`。

`bullets` 同样支持字符串或 `label` / `text` 对象。添加章节、删减项目和调整顺序时修改 JSON，再重新生成。若直接编辑生成的 HTML，下一次生成会覆盖这些手动编辑。

## A4 / A3 排版

- A4 为 210 × 297 mm，正文默认 14 CSS px（10.5pt）。
- A3 为 297 × 420 mm，正文默认 17 CSS px（12.75pt）。
- 两种纸张独立设置字号、页边距、标题、校徽框和证件照尺寸，导出缩放保持为 1。
- 页数与纸张独立：`pageBreaks.A4` 和 `pageBreaks.A3` 可分别设置。分页点是章节 `id`，该章节从下一页开始；续页保留简洁姓名与岗位页眉。若需在某条经历前分页，可以将章节拆成两个具有不同 `id` 的章节。
- 不自动删减内容，也不无限缩小字号。超出固定纸张时导出器报错；应精简表达、使用 `compact`，或设置明确分页点。
- 小屏幕允许横向滚动，保持纸面布局，不把 PDF 版式重排成手机页面。

修改公共 `styles.css` 中的 CSS 变量可统一调节。替换 SVG 后，优先用 `emblemAdjust` 校准自带留白，不要拉伸或改变左侧校徽框的位置。页眉中央区域预留对称空间，避免与校徽、照片重叠；联系方式过长时允许换行。

浏览器只用于预览，正式 PDF 始终通过 `scripts/export-pdf.mjs` / `export-pdf.sh` 生成。交付前检查实际页数、纸张尺寸、图片加载、全文完整性和每页视觉排版。中文楷体依赖系统字体；跨平台复用时应安装可授权使用的相应字体并再次检查换行。
