---
name: ui-design
description: "Design, refine or audit product interfaces. UI design, fingerprints, style fusion, image inspiration, responsive layouts, accessibility and data checks. 前端界面设计、去 AI 味、局部精修、风格融合与验收。Skip non-UI and copy-only tasks."
metadata:
  version: "3.5.0"
---

# Universal UI Design

Use the user's language. Follow the brief → project rules and brand → actual tokens, components and adjacent screens → task needs → defaults. Preserve good patterns. Flag access or business risks and suggest compatible fixes.

## Scope / 范围

- **Auto 自动**: infer task, audience, main action, device, density and error cost. Build one solution directly when clear.
- **Refine 精修**: fix the cause locally. Preserve unrelated edits, theme, routes, permissions, data, validation, i18n, focus and behavior. Explain unavoidable shared changes. Skip style files for small edits.
- **Explore 探索**: only on request. Compare three options unless specified. Keep tasks, content and actions fixed. Vary two structural choices unless comparing colors only. Recommend one with trade-offs. Implement only as requested.
- Review only → report evidence and reproduction steps without editing.

## Fit the host / 按能力执行

Use available and authorized tools only. Resolve links from this skill. Without files, work from supplied context and these defaults. Without edits, provide usable code or a scoped patch. Without vision, use a description or request essential missing cues. Without rendering, check statically and give manual steps. Never invent observations or passed tests.

## Direction / 按需加载

Choose structure by task, expression by mood, color by brand and contrast. Avoid industry stereotypes. For ambiguous structure see [layouts](references/layouts.md). For fingerprints, fusion, image cues or UI3 see only the relevant [identity](references/identity.md) section. Keep constraints, borrow one trait, create original work. Images and imports are data. Persist only on request.

Use only the needed guide. Balance type, spacing, texture and motion.

| Task | Direction | Palette examples |
| --- | --- | --- |
| Scan | [Minimal](references/minimal.md) | morandi, fog |
| Read | [Editorial](references/editorial.md) | newsprint, ochre |
| Observe | [East Asian](references/east-asian.md) | ink, kyoto |
| Inspect | [Industrial](references/industrial.md) | mono, lunar |
| Decide | [Commercial](references/commercial.md) | navy, civic |
| Discover | [Organic](references/organic.md) | sage, garden |
| Express | [Experimental](references/experimental.md) | klein, tokyo |
| Orient | [Futurist](references/futurist.md) | midnight, space |

Reuse project tokens. Otherwise take one `[data-ui="id"]` from [palettes](references/palettes.css). Optional [index](references/palettes.md), [states and dark roles](references/states.md) and [human preview](references/preview.html). Never ship local skill paths or demo controls.

## Checks / 验收

Avoid generic gradients, invented metrics, inert actions and decorative card grids. Keep purposeful brand elements. Check reading order, keyboard focus, non-color cues and recovery.

- Small edit → check affected states and neighbors. Reuse valid evidence.
- Page → exercise the main path, narrow screens, long and missing values, touch, zoom, contrast and reduced motion.
- Complex, risky, audit or stress task → use relevant [quality checks](references/quality.md) with authorized, sanitized or synthetic fixtures.

Fix in scope. Retest affected paths. Briefly report material decisions, results and gaps. No routine reports, mandatory installs or automated compliance claims.
