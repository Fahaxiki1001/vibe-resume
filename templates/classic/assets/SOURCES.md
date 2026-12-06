# Classic 示例素材来源

公开简历的人物、教育与实习经历、项目内容均为模拟数据。清华大学、北京大学、字节跳动、腾讯为真实机构名称，标识仅用于展示模板的素材替换能力，不代表实际就读、任职或机构背书。

| 文件 | 来源与处理 |
| --- | --- |
| `tsinghua.svg` | 来自 [thu-cs-crest-svg 矢量镜像](https://github.com/mattandryc/thu-cs-crest-svg/blob/master/thu-crest.svg)，上游注明原文件来自清华大学旧官网 SVG 地址。保留原始 SVG 路径、颜色和比例；[清华官方校徽规范](https://vi.tsinghua.edu.cn/gk/xxbz/xh.htm)用于核对标识。镜像仓库附带的 GPL-3.0 许可证一并保留在 `tsinghua-svg-LICENSE.txt`。 |
| `pku.svg` | 从[北京大学官方视觉识别手册](https://www.pku.edu.cn/Uploads/Picture/2019/12/04/u5de7ad0c17491.pdf)第 2 页的红色校徽转换；裁切范围为原 PDF 左上坐标 `(41.8584, 116.0553, 193.5514, 267.7493)` pt。通过 PyMuPDF 导出原始矢量路径，保留颜色和比例，不使用位图描摹。[北大标识下载专区](https://vim.pku.edu.cn/xzzq/)提供视觉规范。 |
| `bytedance.svg` | 用户从 Iconfont 下载并提供的字节跳动标识，保留原始透明 SVG。 |
| `tencent.svg` | 来自 [LobeHub Tencent 图标](https://lobehub.com/icons/tencent)。核对本地 `@lobehub/icons` 5.16.0 的 `toc` 中 `Tencent` 与 `Color` 变体后，通过 `getLobeIconCDN` 取得[静态 SVG](https://unpkg.com/@lobehub/icons-static-svg@latest/icons/tencent-color.svg)并本地保存；为 Tencent 企业标识，不使用腾讯云或 QQ 产品标识。 |
| `demo-avatar.png` | AI 生成的演示头像，不是真实候选人的证件照。 |
| `school-emblem.svg`、`id-photo.svg`、`company-logo.svg` | 项目自带的通用占位图，仍可用于不展示具体机构的版本。 |

素材核对日期：2026-12-06。上述第三方学校、公司标识及其授权不因项目代码采用 MIT 而改变；清华 SVG 的上游许可证单独保留。正式个人简历请替换为本人实际学校、公司及头像素材。
