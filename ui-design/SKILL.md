---
name: ui-design
description: "Design, refine or audit frontend pages and components for web, mobile, mini programs and desktop. Task-driven layout, palettes, responsive UI, accessibility and realistic data checks. 界面设计、去 AI 味、局部精修、视觉验收、响应式、无障碍与数据压力测试。Skip non-UI, copy-only and API-only tasks."
metadata:
  version: "2.5.0"
---

# UI Design 2.5

Use the user's language. Work from the current brief → applicable project rules and brand → actual theme, components and adjacent screens → task needs → skill defaults. Check for relevant DESIGN.md, AGENTS.md and token sources locally. Keep existing design decisions across pages. If a pattern causes an access or business risk, flag it and prefer a compatible repair. 先复用，避免把旧缺陷固化为规范。

## Scope & mode / 判断范围

- **Auto 自动** for new work. Infer user, primary action, prerequisite information, device, frequency, density and error cost. Choose one solution and implement directly. No design questionnaire when context suffices.
- **Refine 精修** for local changes. Reproduce the issue, identify the owner and make the smallest effective edit. Preserve unrelated user work, theme, i18n, data, validation, routes, permissions, focus and working interactions. Avoid library swaps, broad rewrites or unrelated formatting. Explain unavoidable shared dependencies. 改一个按钮不读流派和色库。
- **Explore 探索** only when alternatives are wanted. Keep the goal, content, data and actions fixed. Compare three options unless a count is specified. Change at least two structural choices (navigation, hierarchy, layout, order, interaction) unless comparing color only. Recommend one with a trade-off. Share fixtures in visual comparisons. Implement only the requested option or the recommended one when asked to proceed.
- For review only, prioritize observed defects with reproduction steps. 不擅自改代码。Respect explicit redesign scope.

## Structure before style / 按需加载

Pick information structure by task, visual expression by intended feeling, color by brand and contrast. Do not map industries to fixed colors. A bank may need an exception queue, a customer journey or an editorial report. For unclear structure or explicitly requested project design memory see [layout choices and continuity](references/layouts.md). Never auto-create a design file.

If visual direction is needed, read just its guide (one per candidate in Explore). Match type, spacing, material and motion to content. No decoration or animation is a valid choice.

| Task / 主要任务 | Direction | Possible palettes |
| --- | --- | --- |
| 快速查找、录入 / scan | [Minimal](references/minimal.md) | morandi, fog, mono |
| 阅读、叙事 / read | [Editorial](references/editorial.md) | newsprint, ochre, plum |
| 器物、工艺 / observe | [East Asian](references/east-asian.md) | ink, kyoto, vermilion |
| 监控、对账 / inspect | [Industrial](references/industrial.md) | mono, lunar, indigo |
| 办理、交易 / decide | [Commercial](references/commercial.md) | navy, civic, coral |
| 自然探索 / discover | [Organic](references/organic.md) | sage, emerald, garden, dune |
| 展览、发布 / express | [Experimental](references/experimental.md) | klein, tokyo, vermilion |
| 空间、设备 / orient | [Futurist](references/futurist.md) | midnight, space, lunar |

Prefer product tokens. For a fresh palette, extract only the chosen `[data-ui="id"]` block from [palettes.css](references/palettes.css). Use the [index](references/palettes.md) only to compare roles. For status, charts or dark mode read just the relevant section of [color extensions](references/states.md). Never ship local skill paths, the gallery or unsolicited switchers. The [offline gallery](references/preview.html) is for humans, not routine context.

## Proportional checks / 按风险验收

Start with real content. Remove repeated headers, inert actions, invented metrics and unjustified card grids. Keep purposeful brand elements. Preserve reading order, visible keyboard focus, error recovery and meaningful alternatives to color. Use readable type and tabular figures where appropriate.

- Tiny change → check the affected control, state and immediate neighbors. Reuse passing evidence.
- Page → render when possible. Exercise the primary path, relevant widths and long, empty or failing content. Check keyboard flow, touch targets, zoom, contrast and reduced motion.
- Complex, high-impact, audit or stress task → use relevant sections of [quality checks](references/quality.md) for responsive, accessibility, data and visual verification. Prefer existing tools and safe local fixtures. No paid or external dependency required.

Fix in-scope issues and repeat affected checks only. State material decisions, observed results and untested gaps briefly. No routine reports or multiple previews. Never claim compliance from a script.
