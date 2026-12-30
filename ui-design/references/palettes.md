# 配色索引 / Palette index

Choose by brand, contrast and context. Select **one** matching block from [palettes.css](palettes.css). For a narrow edit, existing tokens take precedence. 每个主题均可独立使用。流派和配色可分开选，品牌配色优先。

| ID | 主题 / Palette | 用途 / Use |
| --- | --- | --- |
| `sage` | 鼠尾草绿 / Sage | 复盘 · 研究分析 / Research and reviews |
| `civic` | 政务亮蓝 / Civic blue | 政务 · 公共服务 / Public services |
| `vermilion` | 庄重朱红 / Vermilion | 机构 · 纪念专题 / Institutions and ceremonies |
| `space` | 深空黑金 / Space black & gold | 路演 · 成果展示 / Premium presentations |
| `coral` | 青碧珊瑚 / Teal & coral | 商业 · 双边协作 / Two-sided services |
| `ochre` | 赭石暖棕 / Warm ochre | 文博 · 档案阅读 / Museums and archives |
| `emerald` | 生态翠绿 / Emerald | 生态 · 可持续发展 / Ecology and sustainability |
| `navy` | 藏青鎏金 / Navy & gold | 金融 · 法律服务 / Finance and law |
| `indigo` | 靛紫科技 / Indigo | 技术 · 开发工具 / Developer tools |
| `klein` | 克莱因蓝 / Klein blue | 设计 · 创意品牌 / Exhibitions and brands |
| `plum` | 暮光梅紫 / Twilight plum | 文化 · 生活方式 / Arts and lifestyle |
| `morandi` | 莫兰迪灰 / Morandi gray | 办公 · 高频操作 / Everyday work |
| `ink` | 宣纸墨色 / Ink on rice paper | 书画 · 传统工艺 / Art and craft |
| `kyoto` | 京都秋暮 / Kyoto dusk | 东方庭园 · 季节 / Gardens and autumn |
| `fog` | 北欧晨雾 / Nordic mist | 协作 · 轻量工具 / Light collaboration |
| `newsprint` | 巴黎旧报 / Paris newsprint | 专栏 · 深度报道 / Long-form reporting |
| `lunar` | 月球表面 / Lunar surface | 硬件 · 精密工具 / Hardware tools |
| `dune` | 沙漠日落 / Desert sunset | 旅行 · 地理 / Travel and geography |
| `midnight` | 午夜图书馆 / Midnight library | 深色主视觉 · 书目 / Book collections |
| `garden` | 春日花园 / Spring garden | 花艺 · 生活 / Flowers and lifestyle |
| `tokyo` | 东京街头 / Tokyo streets | 城市 · 活动海报 / Urban events |
| `mono` | 黑白摄影 / Monochrome | 作品集 · 校样 / Photo portfolios |

## 16 个变量 / 16 semantic roles

- `canvas` 页面、`surface` 内容、`selected` 当前项。Use a tick, weight or marker as well as color for selection.
- `ink` 正文、`muted` 次要信息、`accent` 浅底强调。Use these only on the light surfaces above.
- `line` 仅分隔，`control` 用于必要边界。Decorative lines alone cannot identify an input.
- `primary`、`primary-hover`、`primary-pressed` 搭配 `on-primary`。Use `focus` on light backgrounds, with an offset around filled controls.
- `nav` 是可选深底，搭配 `on-nav`、`nav-accent`。Use a light focus ring on this surface. None of these palettes is a complete dark mode. Derive and check dark surfaces separately.
- 保留原产品的警告、成功、错误和涨跌约定。Keep domain colors independent and pair them with words or symbols. Verify contrast on real surfaces after compositing.
