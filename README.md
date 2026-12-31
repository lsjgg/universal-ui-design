# Codex UI Design 2.5.0

简体中文 · [English](README.en.md) · [MIT](LICENSE) · [Changelog](CHANGELOG.md)

让 Codex 按任务设计，沿用现有品牌，并用真实长度的数据和关键操作检查界面。保持 8 种设计流派、22 套配色和每套 16 个语义变量。

![山海志人文主义样例，配合巴黎旧报主题展示杂志阅读界面](preview.png)

## 先看效果

[下载源码 ZIP](https://github.com/lsjgg/codex-ui-design/archive/refs/heads/main.zip)，解压后用浏览器打开 `ui-design/references/preview.html`。保留同目录的 CSS 和 JS 文件。无需安装依赖或启动服务。

- 同一组虚构期刊《山海志》，可以按文章阅读、按目录检索、查看封面校样、收藏或按季节浏览。
- 默认根据流派匹配配色。手动选择一套后再切换流派，就能单独比较布局、字体和交互。选回“跟随流派”恢复自动匹配。
- 可切换中英文，点击色块复制色值，展开下方区域查看全部 16 个变量。收藏仅用于当前预览。
- 试试暗色模式、业务状态和“复制全部 CSS”。可见焦点与筛选结果会跟随当前选择和语言。

## 安装与升级

在 Codex 中发送以下请求。

```text
使用 $skill-installer 从 https://github.com/lsjgg/codex-ui-design/tree/main/ui-design 安装 ui-design
```

手动安装时，将解压后的整个 `ui-design` 目录放入 `~/.codex/skills/`，或自定义 `CODEX_HOME` 下的 `skills`。确认路径为 `skills/ui-design/SKILL.md`。安装后开一个新对话。若列表未刷新，重启 Codex。

**从旧版升级**。先备份并比较本地定制，再替换整个 `ui-design` 目录。只更新 SKILL.md 会缺少按需指南。2.0 的配色标识、色值和三种模式保持兼容。

## 三种用法

| 模式 | 适用场景 | 示例 |
| --- | --- | --- |
| Auto 自动 | 新建，默认直接实现 | `$ui-design 做一个财务对账页。每天处理数百行，先看差额和未匹配项。` |
| Explore 探索 | 需要多个设计方向，默认三种 | `$ui-design Explore 给博物馆藏品页做三个方案，图文内容保持相同，比较阅读顺序和交互。` |
| Refine 精修 | 局部修改，默认保留现有设计 | `$ui-design Refine 改善手机上的长标题和按钮层级。保留品牌色、路由和业务逻辑。` |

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
- **如何验证仓库？** 在仓库根目录运行 `python maintenance/check.py`（Python 3.9+ 标准库）。检查主题、变量、索引、文档链接和 1,286 组对比度。若已有 Node.js、Playwright 和 Chromium，可选运行 `node maintenance/browser.cjs`。浏览器脚本可通过 `BROWSER_CHANNEL` 选择已安装的 Chrome 或 Edge。参见[12 个评测场景](maintenance/scenarios.md)。
- **自动化能证明无障碍合规吗？** 不能。覆盖层、渐变、真实缩放、触屏和读屏体验需人工复核。数据压力测试用于界面验收，不衡量服务端吞吐量。维护工具和业务样例不随技能子目录安装。

## 可选的 AGENTS.md 规则

将这段合并到项目或个人的 AGENTS.md，保留已有规则。

```markdown
## 前端 UI 设计

- 创建或调整界面、组件、布局及配色时使用 ui-design。纯逻辑、接口和文案修改跳过。
- 新建默认 Auto，比较方案时用 Explore，局部修改默认 Refine。尊重明确要求和既有品牌。
- 先考虑受众和任务，再按需读取相应设计流派。结合情绪、构图、字体、色彩、材质和动效实现。
- 按风险检查响应式、长文本、异常状态、焦点和对比度。复用有效验证，明确未测项。不自动生成规范文档。
```

[MIT 许可证](LICENSE)
