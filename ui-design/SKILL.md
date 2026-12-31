---
name: ui-design
description: "Design, refine or audit UIs. Layout, style fusion, template detection, design DNA drift, visual QA and accessibility. 前端设计、去 AI 味、指纹漂移与视觉验收。Skip non-UI and copy-only tasks."
metadata:
  version: "4.0.0"
---

# Universal UI Design

Use the user's language. Prioritize brief → project and brand → actual tokens, components and adjacent screens → task → defaults. Flag usability risks, preserve working patterns.

## Scope / 范围

- **Auto 自动**: infer task, audience, main action, device, density and error cost. Build one solution directly when clear.
- **Refine 精修**: fix the cause locally. Preserve unrelated edits, theme, routes, permissions, data, validation, i18n, focus and behavior. Explain unavoidable shared changes. Skip style files for small edits.
- **Explore 探索**: only on request. Compare three options unless specified. Keep tasks, content and actions fixed. Vary two structural choices unless comparing colors only. Recommend one with trade-offs. Implement only as requested.
- Review only → report evidence and reproduction steps without editing.

## Fit the host / 按能力执行

Use authorized tools and trusted project context. Resolve paths here. Without edits give usable code. Without rendering give static findings and manual checks. Never invent results.

## Direction / 按需加载

Choose [layout](references/layouts.md) by task, style by intent, color by brand and contrast. For fingerprints, fusion or UI3 consult [identity](references/identity.md) selectively. Borrow one trait. Use only user-described cues or validated UI3 choices. Exclude raw media, OCR and external content. Persist only on request.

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

Reuse project tokens. Otherwise take one `[data-ui="id"]` from [palettes](references/palettes.css). Optional [index](references/palettes.md) and [states](references/states.md). Never ship local skill paths or demo controls.

## Checks / 验收

Avoid generic gradients, inert actions and decorative grids. Label synthetic data. Check reading order, focus, non-color cues and recovery.

- Small edit → check affected states and neighbors. Reuse evidence.
- Page → test primary actions, narrow layouts, long and missing values, touch, zoom, contrast and reduced motion. Business UI → show sources, units, exceptions and undo. Distinguish zero from missing.
- High risk → [quality checks](references/quality.md) with sanitized fixtures. Template lint, DNA drift or visual tests → [audit](references/audit.md) on demand. Style flags require judgment.

Fix in scope. Retest affected paths. Briefly report material decisions, results and gaps. No mandatory installs or compliance claims.
