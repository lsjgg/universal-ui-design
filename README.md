# Codex UI Design 2.0

简体中文 · [English](README.en.md) · [MIT](LICENSE)

让 Codex 根据用户要完成的任务设计界面。8 种设计流派分别指导构图、字体、色彩、材质、动效和情绪，22 套配色可独立选择。已有产品优先沿用自己的品牌和组件。

![山海志人文主义样例，配合巴黎旧报主题展示杂志阅读界面](preview.png)

## 先看效果

[下载源码 ZIP](https://github.com/lsjgg/codex-ui-design/archive/refs/heads/main.zip)，解压后用浏览器打开 `ui-design/references/preview.html`。保留同目录的 CSS 和 JS 文件。无需安装依赖或启动服务。

- 同一组虚构期刊《山海志》，可以按文章阅读、按目录检索、查看封面校样、收藏或按季节浏览。
- 默认根据流派匹配配色。手动选择一套后再切换流派，就能单独比较布局、字体和交互。选回“跟随流派”恢复自动匹配。
- 可切换中英文，点击色块复制色值，展开下方区域查看全部 16 个变量。收藏仅用于当前预览。
- 保留原有 12 套配色。2.0 新增宣纸墨色、京都秋暮、北欧晨雾、巴黎旧报、月球表面、沙漠日落、午夜图书馆、春日花园、东京街头、黑白摄影。

## 安装与升级

在 Codex 中发送以下请求。

```text
使用 $skill-installer 从 https://github.com/lsjgg/codex-ui-design/tree/main/ui-design 安装 ui-design
```

手动安装时，将解压后的整个 `ui-design` 目录放入 `~/.codex/skills/`，或自定义 `CODEX_HOME` 下的 `skills`。确认路径为 `skills/ui-design/SKILL.md`。安装后开一个新对话。若列表未刷新，重启 Codex。

**已有 1.x 的用户**请先保留本地定制，比较差异后更新整个技能目录。只替换 SKILL.md 会缺少分流派指南和预览资源。原有的 12 个主题标识与变量值保持不变。若 AGENTS.md 写死了 12 套配色，改用下方片段即可。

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

[技能入口](ui-design/SKILL.md) 按需读取方向指南。[配色索引](ui-design/references/palettes.md) 与 [CSS 变量](ui-design/references/palettes.css) 可独立使用。业务代码只需将选中的一套映射到现有主题系统。色板提供浅底和可选深色导航，完整暗色模式需要单独设计和检查。

## 可选的 AGENTS.md 规则

将这段合并到项目或个人的 AGENTS.md，保留已有规则。

```markdown
## 前端 UI 设计

- 创建或调整界面、组件、布局及配色时使用 ui-design。纯逻辑、接口和文案修改跳过。
- 新建默认 Auto，比较方案时用 Explore，局部修改默认 Refine。尊重明确要求和既有品牌。
- 先考虑受众和任务，再按需读取相应设计流派。结合情绪、构图、字体、色彩、材质和动效实现。
- 避免无依据的蓝绿渐变、卡片堆叠与装饰。检查可读性、目标屏宽、焦点和关键状态。
```

[MIT 许可证](LICENSE)
