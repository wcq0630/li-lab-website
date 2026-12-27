# 李晋课题组 · LiJin Lab

海南医科大学智能医学与技术学院课题组网站。Astro 为每种语言生成独立的静态页面。中文从 `/` 进入，英文从 `/en/` 进入。部署目录是 `dist/`。

## 最快发布更新

1. 在本地修改名册、论文、照片或页面，保存文件。
2. 在 Windows 资源管理器中双击 [发布网站.cmd](发布网站.cmd)，也可在项目目录运行 `npm run update`。
3. 在 [GitHub Actions](../../actions/workflows/pages.yml) 查看发布结果。绿色对勾表示构建和发布已完成。

脚本会提交并推送 `main`，内容包括 `src/` 的页面、样式、数据、脚本和图片，以及字体、图标、项目配置和 README。目录里的草稿、未授权的照片和隐私资料请移到项目外。已有暂存内容时脚本会停止，以免误提交。如果网络中断，恢复后可以重试。发布脚本和工作流本身的变更需要用 Git 手动提交。

习惯用 Git 时，直接提交并执行 `git push origin main` 即可。在 GitHub 网页上编辑并提交到 `main` 同样触发部署。若同时在几台电脑上工作，修改前先用 `git pull --ff-only` 取回最新版本。

## 本地开发

使用 Node.js 22.12 或更高版本和 npm。在项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

浏览器打开终端给出的地址，默认是 [本地首页](http://localhost:4321/)。修改完成后运行 `npm run verify`，再用 `npm run preview` 查看构建版本。`verify` 依次执行名册日期测试、Astro 类型检查、构建和站内链接检查。脚本检查标题、页面语言、重复 ID、锚点、链接、图片与响应式图片候选地址，不访问外部期刊。

## 内容维护

| 内容 | 文件 | 更新方式 |
| --- | --- | --- |
| 课题组简介、联系信息、研究方向和合照 | `src/data/lab.ts` | 同步填写中英文，合照按年份倒序。首页和相册共用同一份数据。 |
| 硕士研究生及毕业记录 | [src/data/masters.json](src/data/masters.json) | 按入学年录入，正常升年级和毕业自动处理。 |
| 教师、博士和早期校友 | `src/data/members.ts` | 这些成员没有统一学制或缺少入学记录，按实际情况更新。 |
| 论文 | `src/data/publications.ts` | 按首次在线发表时间倒序添加，填写 DOI 和主题。首页取标为 `representative` 的前四篇。 |
| 招生专业 | `src/pages/[...lang]/contact.astro` | 同步修改中文和英文的学位与专业名称。 |
| 导航与语言 | `src/lib/site.ts`、`src/layouts/Layout.astro` | 站内链接统一通过 `url()` 生成，并保留部署子路径。 |
| 视觉样式 | `src/styles/global.css` 和对应的 `.astro` 文件 | 全局样式负责颜色、字体、页眉页脚和版心。各栏目样式在对应页面内。 |

组照和头像原件保存在 `src/assets/images/`。用 `import` 引入并通过 Astro 的 `Image` 输出 WebP。不要把未打算公开的原图直接放入 `public/`。源码仓库本身仍包含原件。本地归档 `src/assets/originals/` 和未启用的旧动态 `src/data/news.ts` 不参与构建与同步。

研究方向用 `profiles` 关联成员的 `slug`，用 `papers` 关联论文 DOI。构建时会检查引用是否存在。没有对应论文时保留空数组。论文按首次在线发表年份分组，`venue` 填写期刊名、句点、空格和发表信息。复制引文时使用完整署名、题名、期刊信息和 DOI 链接，省略署名标记。浏览器不允许写入剪贴板时提供手动复制框。

旧版示意插画在原电脑上归档于 `src/assets/originals/art/`，不随网站发布。中文标题使用本地 Noto Serif SC 700 字体子集，许可见 `public/fonts/OFL.txt`。新增文字超出子集时会使用系统字体。

## 硕士名册如何自动更新

新增硕士时，只需在 [masters.json](src/data/masters.json) 的数组里加一条记录，并重新构建发布。下面的名字仅用于说明格式。已有记录保留在原处，升年级、毕业时都不用搬动。

```json
{ "entryYear": 2027, "zh": "示例姓名", "en": "Example Name", "slug": "example-name" }
```

- `entryYear` 是入学年份。中英文姓名和不重复的个人页标识 `slug` 一起填写。标识使用小写字母、数字和连字符，发布后保持不变，以免旧链接失效。
- 按北京时间每年 9 月 1 日升年级。以 2026 级为例，2026 年 9 月为研一，2027 年 9 月升研二，2028 年 9 月升研三，2029 年 7 月 1 日起列入 2029 届校友。提前录入的学生会显示为“即将入学”。仅录入可公开的资料。
- 三年制是默认推算规则。提前或延期可在该生记录内加 `"graduation": "2029-12"`，表示从 2029 年 12 月 1 日起转入校友。日期尚未确定时设为 `"graduation": null`，超过三年仍计入在读。省略该字段会恢复默认规则。全组规则见 [roster.ts](src/lib/roster.ts)。
- 可选字段有 `photo`、`focus` 和 `destination`。将照片放进 `src/assets/images/members/`，例如 `"photo": "example-name.jpg"`。研究介绍和毕业去向都采用 `{ "zh": "中文内容", "en": "English text" }`。网页只在毕业后展示去向，但写入源码的数据会进入公开页面，请确认可以公开后再填。
- 浏览器打开或恢复页面时会重算名册、人数与个人页身份，已打开的页面也会每分钟核对月份。日常升年级和毕业归档无需重新部署。禁用 JavaScript 时会看到上一次构建的名册及月份。
- 搜索姓名、拼音或年份可跨语言保留筛选。`?q=2026级` 查同一入学年，毕业后仍有效。`?q=2026届` 只查该年毕业的学生。`?group=msc1` 始终表示当前研一。

在项目根目录运行以下命令，预览不修改文件，也不改变线上日期。预览只统计 `masters.json` 中的记录，不包含早期缺少入学年份的校友。

```sh
npm run roster
npm run roster -- 2027-07
npm run roster -- 2027-09
```

## 路由与跳转

- 首页展示简介、合影、研究方向和代表论文。完整栏目为 `/research/`、`/members/`、`/publications/`、`/life/` 和 `/contact/`。
- 保留了原来的 `/members/<slug>/`。全员名册按身份分组，`?group=msc1` 只看研一。个人页返回名册时，网址带有对应的 `#member-<slug>`。
- 论文的 `q`、`topic` 和 `year` 条件保存在网址里。例如 `/publications/?q=HCDT&year=2022`。同一次输入不会为每个字符创建一条历史记录。
- 旧首页的 `#top`、`#about` 保留在首页。启用 JavaScript 时，`#research`、`#people`、`#publications`、`#news`、`#contact` 会转至对应栏目。旧的 `memberFilter` 仍可读取。关闭脚本时可通过导航阅读两种语言的完整名册和论文列表。

## 自动部署

`.github/workflows/pages.yml` 在 `main` 更新后用 Node.js 24 和 `npm ci` 安装依赖，执行 `npm run pages:build`。名册测试、类型检查、构建、链接和站点地图检查全部通过后，才把 `output/github-pages/` 发布到 GitHub Pages。无需手动提交生成文件。原有的 `gh-pages` 分支仅保留为旧版备份。

GitHub Actions 会从 Pages 设置中读取完整地址，并自动适配项目子目录和根域名。首次在新仓库启用时，在 Settings → Pages 选择 GitHub Actions，并允许 `main` 部署到 `github-pages` 环境。可以在工作流页点击 Run workflow 重新发布。本地测试其他域名时，可设置 `PAGES_URL` 为完整网址后执行 `npm run pages:build`。

## 更换学校域名

若学校提供独立静态托管，设置 `SITE_URL` 为学校分配的 HTTPS 站点源地址，`BASE_PATH` 设为实际目录（独立子域名用 `/`），运行 `npm run verify` 后上传 `dist/` 的内容。若学校允许继续在 GitHub Pages 托管，配置好 DNS 与 Pages 的 Custom domain 后重新运行工作流，复查中英文链接和站点地图。

默认部署到域名根目录。若部署在 GitHub Pages 项目路径下，构建时设置 `BASE_PATH=/li-lab-website/`。设置 `SITE_URL` 为实际站点的协议与域名即可生成站点地图、规范地址和语言版本链接。Vercel 环境也可读取 `VERCEL_PROJECT_PRODUCTION_URL`。未配置域名时不生成指向占位域名的站点地图。

发布前可在手机上按以下路径复查。

1. 从旧书签 `/?memberFilter=研一#people` 打开个人页，切换语言，点返回，核对原分类和成员位置。
2. 在论文页同时输入关键词、选择研究主题和年份，依次刷新、清除筛选、后退、前进，核对结果。
3. 在首页切换合影，进入对应年份，放大图片，用方向键切换并按 Escape 关闭。
4. 从研究方向进入相关论文或成员介绍，检查地址、栏目高亮和手机菜单。

## 本次内容核对

按名册统计教师、博士和硕士人数。未填写研究方向的成员保留个人页，省略旧版统一的待补文案。没有照片时使用文字名录。吉家宏原图 `jjh.jpg` 为电竞颁奖画面，和其他未使用照片一起归档于 `src/assets/originals/members/`，不随网站发布。

原先指向期刊主页或搜索页的四条记录已改为 DOI 直达链接。书目核对来源为 [Current Bioinformatics](https://www.benthamscience.com/article/149389)、[JITC 2024 年 2 月](https://pubmed.ncbi.nlm.nih.gov/38418394/)、[JITC 2024 年 11 月](https://pubmed.ncbi.nlm.nih.gov/39581706/) 和 [Frontiers in Molecular Biosciences](https://pubmed.ncbi.nlm.nih.gov/35419410/)。MK-NMF 归入首次在线发表的 2025 年，同时列出 2026 年卷期。另补全了 [IEEE 论文署名](https://pubmed.ncbi.nlm.nih.gov/29994279/) 和 [Journal of Cloud Computing 卷期](https://link.springer.com/article/10.1186/s13677-024-00612-0)。
