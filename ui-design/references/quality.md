# 质量验收 / Quality checks

Use sections independently. Define what success looks like for the primary task and its failure path. With a review-only request give findings, not edits. Run checks on authorized local or test surfaces. No production submissions or live bulk actions.

## Visual review / 界面自检

- Within a glance can someone name the current object, exception and next action? Remove a welcome banner or invented KPI that pushes work below the fold.
- Trace navigation, alignment and reading order. Would this still look like the same generic dashboard with a different logo? Use content hierarchy, not a mandatory row of equal cards.
- Test removing nested borders, shadows, gradient fills, icon tiles, pills, repeated summaries and oversized whitespace. Keep an element if it groups independent actions, clarifies status or serves the brand. Do not replace one automatic template with another.
- Use a real rendered state for visual claims. Inspect clipping, uneven rhythm, focus, empty areas and misplaced overlays. Capture only relevant sanitized states for complex changes. Do not publish private screenshots.

## Data and action stress / 真实数据压力测试

Use representative authorized, de-identified shape and distributions in isolated fixtures. Otherwise generate synthetic equivalents and say so. Never copy production rows, people or keys into examples or logs. This tests UI behavior, not server capacity.

| Fixture | Exercise | Pass condition |
| --- | --- | --- |
| 0, 1, page size ±1, 500 mixed rows | sort, filter, paginate, change density | stable identity, order, totals and selection across pages |
| 同名分支、超过 40 字的中文、English expansion ×2, emoji, 96-char unbroken ID | shrink, copy, wrap and expand | action stays reachable, entire value retrievable without hover, no lost characters |
| 0, missing, negative, ±9,999,999,999.99, mixed precision | compare against source, switch locales | sign, decimals and unit remain legible, null differs from zero, no float drift |
| delayed, offline, error, partial success, stale response | retry, double click, navigate back | no duplicate action, state announced, draft survives, stale data never silently replaces new |
| disabled, read-only, forbidden, selected, archived | navigate by keyboard, change permissions in fixture | no misleading action, selection scope explicit, permission checks preserved |

For exceptions compare record by record, including negative mismatches and repeated names. Check sign and total independently using minor units or the project's decimal library. Test correct content, not just absence of overflow.

## Responsive / 响应式

Use the product's breakpoints and component container sizes. Sample the narrowest target, a typical phone and desktop. Add widths just below and above an affected breakpoint. For substantial work include 320 CSS px, portrait/landscape, 200% text and 400% browser zoom where possible. A viewport test does not prove actual zoom or physical device behavior.

Preserve task order, open drawers and unsaved fields across resize. Check sticky actions, safe areas, virtual keyboard, long translations, scroll lock and return focus. Use min-width:0, wrapping and intrinsic sizing before clipping. Allow horizontal scrolling inside a labeled two-dimensional table or canvas when necessary, not the entire page. Never hide essential data or fix overflow by globally clipping it.

## Accessibility / 无障碍

- Native semantics first. Check title, page language, landmarks, headings, labels, names, table headers, image alternatives and status announcements. Confirm name/role/value with the accessibility tree and use a screen reader for meaningful flows when available.
- Tab and Shift+Tab follow logical order. Enter/Space activate native controls. Support expected arrow keys in composite widgets. Escape closes transient overlays and returns focus. Limit a modal's focus while open, prevent keyboard traps elsewhere. Focus must remain visible and unobscured.
- Compare **rendered** text and backgrounds, including selected, hover, error and disabled feedback. Aim for 4.5∶1 normal text, 3∶1 large text and essential control boundaries. Check focus against its actual adjacent surface, including offset rings. Inspect transparency, images, forced colors and gradients visually. Do not infer contrast from token names.
- Use words, symbols or line styles alongside color. Provide tap and keyboard alternatives to dragging or hovering. Prefer 44 CSS px for primary touch targets. Review smaller targets against [WCAG 2.2 target size and exceptions](https://www.w3.org/TR/WCAG22/#target-size-minimum). Respect reduced motion and allow pause of nonessential updates.
- Link errors to the field, explain correction, retain input and announce status without stealing focus. Check loading, empty results, successful retry and partial errors.

## Optional automation / 可选检查

If the project already uses Playwright, run the adjacent [inspect.js](inspect.js) expression through its local test runner on the relevant state. Example for a trusted local skill path in Node:

```js
const expression = await readFile(pathToInspectJS, 'utf8') // node:fs/promises
const findings = await page.evaluate(expression)
```

It only inspects the rendered document. It returns issue codes, element ordinals and measurements, never page text. Use it after keyboard focus moves, resize or opening a dialog. It does not submit forms, synthesize clicks or upload data. CSS effects, true accessible names, inner scroll regions, iframes, shadow DOM and assistive technology need human or project-specific review. A flag is a lead, not a violation. Without automation use the same checks manually.

Report actual viewport, action, symptom, severity, correction and retest as briefly as practical. Preserve evidence for unchanged areas. Label skipped checks and distinguish emulation from device testing. [WCAG 2.2 reference](https://www.w3.org/TR/WCAG22/).
