---
name: ui-design
description: "Design or refine interfaces, pages, components and themes for web, mobile, mini programs and desktop products. Choose typography, layout, palettes, texture and motion by user task. 前端界面设计、页面开发、换肤、美化和去 AI 味。支持自动选型、方案探索与局部精修。Skip pure logic, API, copy-only and non-UI work."
metadata:
  version: "2.0.0"
---

# UI Design · 2.0

Respond in the user's language. Follow the current brief, then the existing product, then these defaults. 用户指定优先，继承产品规范，缺少约束时再选型。Keep scoped fixes local. A palette is a starting point, never a reason to replace branding.

## 选择模式 / Choose a mode

- **Auto 自动** (default for new work). Infer the audience and main task, pick one direction and implement directly. 信息足够时直接做，不先发问卷、方案或多份预览。
- **Explore 探索** (only on request for alternatives). Compare three directions unless the user specifies another count. Keep content and core actions fixed. Vary at least two structural choices, e.g. hierarchy, navigation, typography, interaction. Respect a request for color-only variants. Briefly explain the trade-off and recommend one. 只要方案时保留现有实现，要求直接落地时实现首选方案。
- **Refine 精修** (default for existing UI changes). Read nearby screens, tokens, components and breakpoints. Identify specific friction and make the smallest effective visual change. Preserve routes, data, permissions, keyboard order, working states and user edits. 若用户明确要求改版，可在授权范围内重选。Do not load a new style for a simple alignment fix.

## 决策顺序 / Make the design decisions

1. Name the primary action and the information needed before it. Note the device, frequency of use, reading distance, real content, brand assets and the user's desired feeling. Choose one emotional goal and one constraint, e.g. “calm under pressure, 60 rows visible”. 不默认“科技”就用蓝紫，“商业”就用青碧。
2. Pick the closest row by task. Read **only the linked direction you need**, one per candidate for Explore. Treat these as starting points. If the project supplies a complete direction, use it. 任务优先于行业标签。银行内部对账看工业或极简，对客服务看商业，品牌年刊看人文。

| 任务与情绪 / Task and feeling | 设计方向 / Read on demand | 起始配色 / Starting IDs |
| --- | --- | --- |
| 高频录入、查找，安静清晰 / fast, quiet tools | [极简主义 · Minimal](references/minimal.md) | morandi, fog, mono |
| 阅读、出版、叙事，温暖 / long-form reading | [人文主义 · Editorial](references/editorial.md) | newsprint, ochre, plum |
| 文化、馆藏、工艺，含蓄 / slow observation | [东方美学 · East Asian](references/east-asian.md) | ink, kyoto, vermilion |
| 排查、监控、比对，准确 / technical inspection | [数字工业 · Industrial](references/industrial.md) | mono, lunar, indigo |
| 决策、服务、交易，信任 / confident decisions | [现代商业 · Commercial](references/commercial.md) | navy, civic, coral |
| 自然、旅行、健康，松弛 / organic exploration | [自然主义 · Organic](references/organic.md) | sage, emerald, garden, dune |
| 作品、展览、活动，惊喜 / expressive launches | [实验艺术 · Experimental](references/experimental.md) | klein, tokyo, vermilion |
| 空间、设备、沉浸，专注 / focused, spatial UI | [未来主义 · Futurist](references/futurist.md) | midnight, space, lunar |

3. Turn the goal into six choices. **情绪 / mood** guides tone. **构图 / layout** sets the first action, grid and density. **字体 / type** defines hierarchy, script coverage and numeric alignment. **色彩 / color** sets surfaces and states. **材质 / material** should support the content. **动效 / motion** communicates cause and effect. Flat surfaces and instant updates are valid choices. Keep these decisions internal unless useful to the user.
4. Only for a new palette, consult [color index](references/palettes.md) when more options are needed, then extract the selected `[data-ui="id"]` block from [palettes.css](references/palettes.css). Apply semantic tokens in the project's own theme or component API. Do not ship the entire catalog, embed local skill paths, or add a switcher unless requested. 需要人工比较时可离线打开 [设计样例](references/preview.html)。Do not copy the demo's fictional data or layout into the product.

## 实现与检查 / Implement and check

- Build around real content. Prefer alignment, meaningful whitespace, rules and grouped controls. Reserve cards for independent objects, badges for useful distinctions. Avoid default gradient heroes, stacked panels, repeated icon tiles, empty charts, invented claims or decorative controls. A distinctive detail should help recognition or use. 有意保留符合品牌的蓝绿、渐变或卡片。
- Use the existing spacing and type scale. When absent, start near 14–16px for Chinese UI text, 1.5 line height, a 4/8px rhythm and tabular numbers for aligned amounts. Use readable fallbacks. Let mobile reprioritize actions instead of shrinking everything. Respect reduced motion, keyboard focus and touch access.
- Inspect changed views at relevant sizes with long labels and applicable loading, empty, error, disabled and selected states. Check final contrast after overlays, aiming for ≥4.5∶1 for normal text and ≥3∶1 for large type and essential UI boundaries. Never rely on color alone. Fix observed problems in scope. Reuse valid tests. 不为简单改动生成额外报告。If a new direction was chosen, mention why in one sentence and disclose any check that could not run.
