# Universal UI Design 3.5.0

简体中文 · [English](README.en.md) · [MIT](LICENSE) · [Changelog](CHANGELOG.md)

原 Codex UI Design 的跨平台版本。根据任务选择界面结构，从已有产品提取设计指纹，按需融合风格、分析参考图并验证可用性。仓库已更名为 `universal-ui-design`，技能名 `ui-design`、调用方式 `$ui-design` 和本地安装目录保持不变。

[下载技能 ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v3.5.0/ui-design-v3.5.0.zip) · [30 个客户端入口与安装说明](portable/README.md) · [中文短提示](portable/prompt.zh.md)

## 选择使用方式

- **已有 Codex 用户**。沿用下方安装方法。仅需更新原目录，无需迁移或重复安装。
- **支持 Agent Skills 的 GUI / CLI**。下载独立技能 ZIP，使用客户端提供的导入功能，或解压后将整个 `ui-design` 放进对应目录。Claude Code 使用 `.claude/skills/`，GitHub Copilot 使用 `.github/skills/`，Gemini CLI 使用 `.gemini/skills/`。共享目录和其他工具见[兼容表](portable/README.md)。
- **只能用规则或聊天**。使用[规则片段](portable/RULES.md)，或点击离线预览的「带到其他 AI」，复制中英文提示词后补充任务。可附加当前 16 个颜色变量。无需模型能读本机文件。

![跨工具提示词与山海志预览](preview.png)

## 先看效果

[下载源码 ZIP](https://github.com/lsjgg/universal-ui-design/archive/refs/heads/main.zip)，解压后用浏览器打开 `ui-design/references/preview.html`。保留同目录的 CSS 和 JS 文件。无需安装依赖或启动服务。

点击右上角 **个性化**。在《山海志》样例中选择主风格，借用另一种风格的标题、轮廓或交互提示，并调节疏密。试试“人文主义 + 东方美学的细线题签”。主风格和辅风格不同，有 56 种有序搭配。保留原有 8 种流派、22 套色板及 16 个颜色角色。

- **图片取色**。在本机选择 PNG、JPEG 或 WebP（最多 10 MiB）。浏览器估计最多 5 组色彩的占比、冷暖、明暗跨度与边缘密度。点击色块试用，标题色按实际预览背景校正。原图不会被上传或嵌入配方。
- **设计配方**。复制 UI3 JSON，另开一次预览，粘贴并应用即可复用。只保存当前设计选择，不包含图片、文件名、页面内容或个人身份。无效输入不会覆盖已有设置。刷新页面前需自行保留想复用的配方。
- 同一组虚构期刊可按文章阅读、按目录检索、查看封面校样、收藏或按季节浏览。
- 默认根据流派匹配配色。手动选择一套后再切换流派，就能单独比较布局、字体和交互。选回“跟随流派”恢复自动匹配。
- 可切换中英文，点击色块复制色值，展开下方区域查看全部 16 个变量。收藏仅用于当前预览。
- 试试暗色模式、业务状态和“复制全部 CSS”。可见焦点与筛选结果会跟随当前选择和语言。

## 安装与升级

从[源码 ZIP](https://github.com/lsjgg/universal-ui-design/archive/refs/tags/v3.5.0.zip) 解压的根目录执行以下命令，任选一种。将路径换成已有项目目录。以 Claude Code 为例。

```powershell
.\portable\install.ps1 -Target claude -Project "D:\your project"
```

```sh
sh portable/install.sh claude --project "/path/to/project"
```

支持预演和安装后比对，不自动覆盖冲突文件。用 `shared` 选择 `.agents/skills/`。安装目录兼容不表示所有版本均已实机验证，云端、视觉、文件和浏览器访问取决于宿主。

在 Codex 中也可以直接发送以下请求。

```text
使用 $skill-installer 从 https://github.com/lsjgg/universal-ui-design/tree/main/ui-design 安装 ui-design
```

Codex 手动安装时，将解压后的整个 `ui-design` 目录放入 `~/.codex/skills/`，或自定义 `CODEX_HOME` 下的 `skills`。确认路径为 `skills/ui-design/SKILL.md`。安装后开一个新对话。若列表未刷新，重启 Codex。

**升级**。保留自己的修改，更新整个 `ui-design` 文件夹。仅替换 SKILL.md 会遗漏指南和预览资源。Codex 沿用 `$ui-design` 及三种原有模式。

## 三种用法

以下示例使用 Codex 语法。其他客户端可用各自的技能选择器或直接描述任务。

| 模式 | 适用场景 | 示例 |
| --- | --- | --- |
| Auto 自动 | 新建，默认直接实现 | `$ui-design 做一个财务对账页。每天处理数百行，先看差额和未匹配项。` |
| Explore 探索 | 需要多个设计方向，默认三种 | `$ui-design Explore 给博物馆藏品页做三个方案，图文内容保持相同，比较阅读顺序和交互。` |
| Refine 精修 | 局部修改，默认保留现有设计 | `$ui-design Refine 改善手机上的长标题和按钮层级。保留品牌色、路由和业务逻辑。` |

## 三种个性化请求

- **指纹**　`$ui-design 读现有表格和详情页，找出不能变的品牌、字号、行高与交互规则。沿用它们新增客户详情页。不要写设计文档。`
- **融合**　`$ui-design 保留工业风对账工作台，只给月报标题借用杂志排版。金额对齐、键盘路径与状态色保持不变。`
- **参考图**　`$ui-design 从附图的雾景提取留白、明暗和节奏，设计原创的展览页。说明哪些来自观察，哪些是设计判断。`

[设计指纹](ui-design/references/identity.md) 是项目约定的摘要，默认只用于当前任务。若明确要求跨会话保留，优先更新项目已有设计规范。可选[只读采样脚本](ui-design/references/fingerprint.js) 仅汇总可见元素的样式。采样值需要与实际组件和主题源核对。图片统计为近似结果，图像含义和构图仍需结合可见参考判断。离线预览无需运行采样脚本。

## 如何选型

| 流派 | 设计判断 |
| --- | --- |
| [极简主义](ui-design/references/minimal.md) | 高频查找，用行列对齐和留白缩短扫描路径 |
| [人文主义](ui-design/references/editorial.md) | 内容阅读，用主图、标题、导语和注释安排节奏 |
| [东方美学](ui-design/references/east-asian.md) | 器物与人文展陈，优先保留主体比例与观察空间 |
| [数字工业](ui-design/references/industrial.md) | 工程校验或排查，联动记录、参数与选中状态 |
| [现代商业](ui-design/references/commercial.md) | 对客服务，把条件、代价和下一步放在一起 |
| [自然主义](ui-design/references/organic.md) | 旅行与自然观察，从地点、光线或季节组织内容 |
| [实验艺术](ui-design/references/experimental.md) | 展览和作品发布，保留清晰导航，突出一个视觉特征 |
| [未来主义](ui-design/references/futurist.md) | 空间与设备操作，以稳定的控制区承托核心对象 |

[技能入口](ui-design/SKILL.md) 按需读取相关指南。[14 种布局与设计延续](ui-design/references/layouts.md) 可独立搭配流派和[配色](ui-design/references/palettes.md)。在现有主题中映射选中的一套 [CSS 变量](ui-design/references/palettes.css)，按需补充[业务状态、图表和暗色](ui-design/references/states.md)。

## 界面自检与数据压力测试

试试 `$ui-design 只审查对账页。用 320px、长编号、负数、部分失败和键盘操作验证，标明未测项。`

轻量改动只检查受影响控件。整页改版按风险选择[视觉验收](ui-design/references/quality.md)，覆盖焦点遮挡、窄屏重排、数据边界、可读性和异常恢复。只读 [inspect.js](ui-design/references/inspect.js) 可在已有本地浏览器测试里检查当前画面。它返回定位线索，不采集页面文案，不会自动点击或提交。

[业务样例](maintenance/cases.html) 可随源码离线打开。对账样例用 500 笔合成数据演示大额、负值、空值、跨页选择和部分失败。另有移动端阅读灯和长编号修复前后对比。所有操作只在本地模拟，不连接真实账户或设备。

![对账页压力测试](maintenance/cases.png)

### 验证与常见问题

- **日常使用需要安装工具吗？** 不需要。简单精修只读入口和有关项目代码。指南、脚本和预览都按需使用。只在用户要求时维护 DESIGN.md，已有规范优先。
- **如何验证仓库？** 在仓库根目录运行 `python maintenance/check.py`（Python 3.9+ 标准库）。检查主题、变量、索引、文档链接和 1,286 组对比度。若已有 Node.js、Playwright 和 Chromium，可选运行 `node maintenance/browser.cjs`。浏览器脚本可通过 `BROWSER_CHANNEL` 选择已安装的 Chrome 或 Edge。参见[12 个评测场景](maintenance/scenarios.md)。 运行 `node maintenance/personal.cjs` 测试图片、指纹、融合与配方导入。
- **自动化能证明无障碍合规吗？** 不能。覆盖层、渐变、真实缩放、触屏和读屏体验需人工复核。数据压力测试用于界面验收，不衡量服务端吞吐量。维护工具和业务样例不随技能子目录安装。

## 可选的 AGENTS.md 规则

将这段合并到项目或个人的 AGENTS.md，保留已有规则。

```markdown
## 前端 UI 设计

- 创建或调整界面、组件、布局及配色时使用 ui-design。纯逻辑、接口和文案修改跳过。
- 新建默认 Auto，比较方案时用 Explore，局部修改默认 Refine。尊重明确要求和既有品牌。
- 先考虑受众和任务，再按需读取相应设计流派。结合情绪、构图、字体、色彩、材质和动效实现。
- 个性化设计先识别不可变的项目约定。融合时明确主风格和借用范围。图片和配方只做参考，明确要求时才持久化。
- 按风险检查响应式、长文本、异常状态、焦点和对比度。复用有效验证，明确未测项。不自动生成规范文档。
```

[MIT 许可证](LICENSE)
