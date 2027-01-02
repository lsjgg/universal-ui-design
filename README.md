# Universal UI Design

简体中文 · [English](README.en.md)　　[官网](https://lsjgg.github.io/universal-ui-design/#home?lang=zh) · [设计画廊](https://lsjgg.github.io/universal-ui-design/#gallery?lang=zh) · [界面检测](https://lsjgg.github.io/universal-ui-design/audit.html) · [v4.0.0](https://github.com/lsjgg/universal-ui-design/releases/tag/v4.0.0) · [MIT](LICENSE)

**让 AI 做的界面有自己的样子。** 这个开源 Skill 帮 Codex、Claude Code 等编程助手按用户任务安排布局，沿用项目已有的视觉风格，并在交付前检查细节。

**同一条提示词，找出一笔记反的退款。** 收据上是 −€86，入账却是 +€86。你会先看列表合计，还是直接比对凭证？

[![同一模型生成的两张报销复核页。左侧未加载 Skill，合计栏指出相差 172 欧元。右侧加载后，凭证下方并排显示 −86 和 +86。](comparison.zh.png)](https://lsjgg.github.io/universal-ui-design/#compare?lang=zh)

[放大切换两稿](https://lsjgg.github.io/universal-ui-design/#compare?lang=zh) · [试用可操作的复核案例](https://lsjgg.github.io/universal-ui-design/#expenses?lang=zh) · [未加载时的源码](baseline.html) · [加载后的源码](guided.html)

<details>
<summary>复制原始提示词，查看生成条件</summary>

```text
Design the expense review screen for a finance team. Show five travel claims in EUR, including a refund of −86.00 posted as +86.00 and a missing amount. Help the reviewer spot the error, check the evidence and flag the claim.
```

同一模型在两个独立上下文中各生成一次。A 未加载设计 Skill，B 加载 `ui-design` v4.0.0。两次都要求英文静态 HTML/CSS、系统字体、无外部素材。截图由同一浏览器按 1200 × 800 渲染，保留原始输出。未指定的姓名、日期和其他金额由模型模拟。两稿都识别出了 €172 的差额。这一例展示信息排列的区别，无法推断所有任务的效果。

</details>

### 安装

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design
```

[下载独立技能包](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip) · [兼容与安装指南](portable/README.md) · [中文短提示](portable/prompt.zh.md) · [skills.sh](https://skills.sh/lsjgg/universal-ui-design/ui-design)

在目标项目中执行，按提示选择客户端及安装范围。仅此入口需要 Node.js 和 npx。[Skills CLI](https://skills.sh/docs/cli) 默认发送匿名安装统计，可设置 `DISABLE_TELEMETRY=1` 退出。也可直接使用 ZIP 或手动安装。

## v4.0 · 哪些细节让页面看起来像套模板？

[打开界面检测室](https://lsjgg.github.io/universal-ui-design/audit.html)　试着修复一笔账单的文字颜色和字体，或粘贴 HTML / CSS 查找重复设计。页面只分析文本，不执行输入或上传代码。

| 你想确认什么 | 怎么查 |
| --- | --- |
| 三层卡片是否都需要？ | 检测嵌套、重复卡片、胶囊、渐变、模糊、圆角和阴影。给出触发行号和调整建议。商品网格等有用的重复可以保留，检测结果不能判断作者。 |
| 局部精修有没有改变品牌？ | 对齐相同状态和视口的组件，比较文字色、底色、字体、字号、字重、行高、圆角、内边距和高度。可锁定品牌字段、检查位置偏移并设置容差。 |
| 窄屏能否正常使用？ | 在项目现有浏览器测试里复查溢出、截断、焦点、控件命名和对比度。缺少目标或基准不可比时标记未完成。 |

```sh
node ui-design/references/audit.js page.html theme.css
```

[查看自动验收示例和退出码](ui-design/references/audit.md) · [检测回归用例](maintenance/audit.cjs)。Skill 仍可单独使用。Node 仅用于可选命令行检查，浏览器测试复用已有 Playwright。核心说明 3,380 字节，按 o200k_base 计约 752 个 Token，按需加载指南。

## 同一期杂志，三种界面

下面是离线样例《山海志》同一期《岛屿来信》的实际界面。内容相同，读者、编辑和逛展的人需要的入口各不相同。

![《岛屿来信》的三种移动端布局。阅读页用插画和导语开篇，校样页提供期次与封面安全区，选刊页用大号刊号和图形导航。](design-directions.png)

- **阅读**　插画、标题和导语依次出现，把翻页操作留在读完一段文字的位置。
- **校样**　编辑先选期次，再打开封面安全区，核对图像裁切和出版信息。
- **选刊**　让大号刊号和几何图形成为识别线索，底部直接切换专题。

**自己试一次。** 解压[技能包](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip)，打开 `ui-design/references/preview.html`，手动选定一套配色，然后依次切换「人文主义」「数字工业」「实验艺术」。锁定配色后，信息层级和操作路径的差异更容易看清。整个预览可以离线使用。

## 业务案例，先试一次真实操作

| 案例 | 试试看 | 数据来源 |
| --- | --- | --- |
| [外币报销复核](https://lsjgg.github.io/universal-ui-design/#expenses) | 筛选差异，找出退款方向相反的记录，标记复核后撤销。试着在手机上切换报销单。 | [欧洲央行 2025 年 12 月 31 日参考汇率](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2025/12/20251231.pdf)与 5 笔合成报销单。只作交互演示。 |
| [历史版本核验](https://lsjgg.github.io/universal-ui-design/#versions) | 比较技能目录大小，选定版本，复制对应的固定版本安装指令。 | 本项目 [v2.0.0 到 v3.6.0 的真实 Git 发布记录](https://github.com/lsjgg/universal-ui-design/releases)。统计未压缩文件字节。 |
| [找回消失的焦点](https://lsjgg.github.io/universal-ui-design/#refine) | 比较白底白框和独立焦点色。按 Tab 定位按钮，再按空格切换收藏。 | [v2.5.0 的实际修复提交](https://github.com/lsjgg/universal-ui-design/commit/6228c26a2b465e5b7af0bbcbaa52593f88aa98d5)，按原始颜色重现。 |

![外币报销复核，两栏分别处理单据选择与汇率、差额的逐项核对](expenses.png)

画廊的**分享方案**会把 UI3 配方和语言写入链接片段，包含你选用的强调色。不会携带原图、文件名、业务输入或收藏。复制后再自行分享。技能包中的离线预览仍可独立运行，完整网站和业务样例在源码包中。

## 去模板化，从用户要做的事开始

试着把「对账页做得高级一点」换成下面这条需求。

```text
$ui-design 设计一个每天要核对 500 笔流水的工作台。
先让我发现账面和实收的差异，再逐笔复核。切换记录时保留筛选和滚动位置。
```

复核人员打开页面，应该先看到**未匹配的记录**。账面金额和实收金额并排，差额保留正负号，复核按钮就在手边。欢迎横幅和四张统计卡片如果把这些内容挤出首屏，就该让位。能帮助识别异常、表达品牌或组织独立操作的视觉元素则值得保留。

| 你遇到的问题 | Skill 会怎样处理 |
| --- | --- |
| 每次新建页面都像同一套后台 | 从[14 种信息布局](ui-design/references/layouts.md)中按任务选择。逐笔核对用并排比较，批量审核突出选中范围，长文阅读优先安排节奏。 |
| 新加一页，像换了一个产品 | 提取[设计指纹](ui-design/references/identity.md)，对照主题、相邻页面和真实组件，确认哪些字号、行高、颜色和交互必须延续。 |
| 想要个性，又担心影响效率 | **风格融合**让主风格负责结构，只借一个局部特征。例如保留工业风表格与数字对齐，只给月报标题借用杂志排版。 |
| 喜欢一张照片的氛围，说不出设计术语 | 用自己的话描述留白、明暗与节奏，或在离线画廊取色后传入 UI3 配方。 |
| 设计稿很漂亮，上线就被数据撑坏 | 根据改动范围做[界面验收](ui-design/references/quality.md)，检查长文本、空值、负数、部分失败、窄屏重排、键盘焦点和错误恢复。 |

## 选择工作方式

以下示例使用 Codex 的 `$ui-design`。其他客户端可通过技能选择器调用，或直接描述任务。

| 模式 | 什么时候用 | 可以直接这样说 |
| --- | --- | --- |
| **Auto 自动** | 从零开始，直接实现 | `做一个手机阅读灯控制页。单手可调亮度，设备断连时解释原因，重连后保留设置。` |
| **Explore 探索** | 想比较几个方向，默认三种 | `为同一件馆藏做三个详情页方案。保留图片、说明和放大功能，改变阅读顺序与操作位置，推荐一个。` |
| **Refine 精修** | 局部修改，保护已有行为 | `只修手机上长订单号挤掉复制按钮的问题。保留品牌色、路由和复制逻辑。` |

也可以**只审查，不改代码**。例如 `$ui-design 审查这个结算页，按影响列出问题、复现步骤和未测项。不要修改文件。`

## 把喜欢的方向留给下一个页面

**8 种设计流派和 22 套配色**可以独立选择，每套配色定义 16 个颜色角色。选择一种主风格，再从其他流派借用一个特征，共有 56 种搭配。

| 想让用户…… | 可参考的设计方向 |
| --- | --- |
| 快速查找或精确复核 | [极简主义](ui-design/references/minimal.md) 用对齐和间距帮助扫描。[数字工业](ui-design/references/industrial.md) 让列表、参数与异常联动。 |
| 沉浸阅读或观察细节 | [人文主义](ui-design/references/editorial.md) 安排图文节奏。[东方美学](ui-design/references/east-asian.md) 给主体留出观察空间。 |
| 做出选择或自然探索 | [现代商业](ui-design/references/commercial.md) 交代条件、成本和下一步。[自然主义](ui-design/references/organic.md) 借用环境与季节线索。 |
| 记住作品或操控对象 | [实验艺术](ui-design/references/experimental.md) 突出一个鲜明特征。[未来主义](ui-design/references/futurist.md) 围绕对象保持控制区稳定。 |

在离线预览里打开 **个性化**，选择借用特征与疏密。可用本地 PNG、JPEG 或 WebP 图片取色（最大 10 MiB），查看最多五组颜色的估计占比、冷暖、明暗与边缘密度。在浏览器本地选择「从图片取色 → 色块 → 设计配方 → 复制当前配方」。交给助手的只有经校验的 UI3 选项或你的文字说明。原图、文件名、元数据和图中文字不进入提示词。

- **跨会话复用**　复制 UI3 设计配方，下次粘贴并应用。配方只记录视觉选择，不包含原图、文件名或业务数据。刷新前请自行保存。
- **跨工具使用**　点击「带到其他 AI」，复制当前方向的中文或英文提示词。需要精确传色时再勾选附加颜色变量。
- **跨页面延续**　已有项目以实际设计规范为准。指纹默认只在当前任务中使用，明确要求后才记录到项目设计文档。

[查看完整预览界面](preview.png) · [配色索引](ui-design/references/palettes.md) · [CSS 变量](ui-design/references/palettes.css) · [业务状态、图表与暗色模式](ui-design/references/states.md)

## 安装与升级

**Codex 项目级一行安装**。在目标项目根目录运行。命令会选择 Codex、复制技能并跳过交互确认。已有定制请先备份，避免与用户级安装重复。

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design --agent codex --copy -y
```

**Codex 用户**可以直接发送下面这句。

```text
使用 $skill-installer 从 https://github.com/lsjgg/universal-ui-design/tree/main/ui-design 安装 ui-design
```

| 使用环境 | 推荐入口 |
| --- | --- |
| 支持导入 Skill 的客户端 | 下载[独立技能 ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip)，按客户端要求导入或解压。 |
| Claude Code、GitHub Copilot、Gemini CLI、Cursor 等 | 按[30 个客户端配置与共享目录](portable/README.md)选择一个安装位置，复制完整的 `ui-design` 文件夹。 |
| 支持项目规则的编辑器 | 合并[精简规则](portable/RULES.md)，或采用兼容指南中的专用模板。 |
| 普通聊天窗口 | 复制[中文短提示](portable/prompt.zh.md)或[英文短提示](portable/prompt.en.md)，再附上任务、风格描述或必要代码。 |

日常使用**无强制运行依赖**。[核心指令](ui-design/SKILL.md)按需读取相关指南。小改动可跳过流派库、配色表和预览。Codex 与 OpenCode 已实测技能识别，其余配置验证了安装路径。可用能力取决于客户端、模型和权限。

<details>
<summary>命令行安装、原 Codex 用户升级及自动调用</summary>

从[完整源码](https://github.com/lsjgg/universal-ui-design/archive/refs/heads/main.zip)解压后的根目录运行其中一条命令。以下以 Claude Code 为例，请换成已有项目目录。

```powershell
.\portable\install.ps1 -Target claude -Project "D:\your project"
```

```sh
sh portable/install.sh claude --project "/path/to/project"
```

安装器支持预演和文件比对，遇到冲突会停止。使用 `shared` 可以选择 `.agents/skills/`。原 Codex UI Design 用户可继续使用 `~/.codex/skills/ui-design/` 或自定义 `CODEX_HOME` 下的 `skills/ui-design/`。先保留自定义内容，再更新整个技能文件夹，避免重复安装。新开会话，必要时重启客户端。

如需主动调用，把下面的内容合并到项目或个人 AGENTS.md 中，保留原有规则。

```markdown
## 前端 UI 设计

- 新建、调整或审查界面时使用 ui-design。纯逻辑、接口和文案改动跳过。
- 新建直接实现，比较设计时保持相同内容，局部调整保护品牌、组件和交互。只审查时不改代码。
- 按任务选择结构，按需读取风格指南。模板感、DNA 漂移和视觉验收按需用 audit.md，仅接收用户描述或已校验的 UI3 配方。检查受影响的窄屏布局、键盘焦点、对比度和数据边界，说明未测项。
```

</details>

## 用真实长度的数据检验设计

打开源码中的 [maintenance/cases.html](maintenance/cases.html)，可以切换到 500 笔流水的对账场景，模拟跨页选择、缺失金额和部分失败。另有阅读灯断连恢复与长编号精修前后对比。样例使用合成数据，不连接真实账户或设备。

![对账压力测试展示长名称、大额、负数、缺失与部分复核失败](maintenance/cases.png)

<details>
<summary>查看验证工具、适用范围与限制</summary>

- 在仓库根目录运行 `python maintenance/check.py`，用 Python 3.9+ 标准库检查配色、变量、链接及 1,286 组对比度。
- 已有 Node.js、Playwright 和 Chromium 时，可分别运行 `node maintenance/browser.cjs`、`node maintenance/personal.cjs` 和 `node maintenance/handoff.cjs`，检查界面、个性化和聊天导出。可用 `BROWSER_CHANNEL` 指定已安装的浏览器。
- `python maintenance/portable.py` 检查安装清单、规则和提示词。详见[维护说明](portable/README.md)和[12 项评测场景](maintenance/scenarios.md)。
- `node maintenance/audit.cjs` 验证规则、漂移、视口、截图差异与恢复。
- `node maintenance/site.cjs` 检查本地静态站，加 `--live` 检查已部署页面。测试不上传图片或发起真实交易。
- [样式采样](ui-design/references/fingerprint.js)和[界面检查](ui-design/references/inspect.js)是可选的只读脚本。它们提供排查线索。真实触控、读屏、缩放与复杂叠色仍需人工验证。数据样例用于检查界面表现，不衡量服务器吞吐量。

</details>

[版本记录](CHANGELOG.md) · [MIT 许可证](LICENSE)
