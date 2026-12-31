# Personalization / 个性化设计

Read only the relevant section. Use evidence in the current project. A preference belongs to this product and scope, not every future project.

## 1 · 设计指纹 / Fingerprint

For continuity, inspect the nearest design source (DESIGN.md, theme, component library) and one representative screen. Consult a second screen if a pattern might be an exception. Reconcile actual use with the documented source. Mark one-off observations as provisional. Preserve intentional differences across device, density and light/dark modes.

For measured drift use the [paired check](audit.md) on equivalent components. Keep a short working fingerprint. Only include fields that change the outcome.

- **Scope** — product/route, users and main action. Distinguish public and internal views.
- **Locks** — reference the owner of brand, semantic color, font scale, spacing, radii, shadows, icons, row heights, navigation, breakpoints and motion. Record exceptions, not a copy of the theme.
- **Expression** — base, optional borrowed trait and a useful signature, e.g. the active section number doubles as a location cue. Translate “calm” into fewer competing accents, not hidden data.
- **Checks** — compare the same component and state on a neighboring screen, narrow view and relevant theme. Flag drift only when it cannot be explained by the task.

Optional browser evidence: evaluate the [read-only expression](fingerprint.js) in the project's existing local browser test with `page.evaluate(await readFile(path, 'utf8'))`. It summarizes visible styling without page text, URLs, identifiers or interaction. Frequencies do not define brand rules. Confirm against source. No browser? Read code and distinguish inferred from observed.

默认只在本次任务中使用。Only if asked to persist, merge a concise scoped block into the existing owner, or DESIGN.md when no owner exists. Preserve unrelated sections. No global writes, hidden cache, source images or client records. Example:

> Billing / reconciliation · lock theme.ts + LedgerRow. Industrial, dense. Borrow editorial section titles only. Keep amount alignment, focus and error meanings. Below the existing compact breakpoint show the discrepancy first. Verify with long IDs.

## 2 · 风格融合 / Fusion

Choose a lead to own structure, density, navigation, controls and states. Borrow one observable trait from a second direction on a named surface. Choose by task, not by averaging colors or mixing frameworks. Respect a specified ratio as emphasis, not pixel math. Map preferences to a concrete edit: restrained → remove secondary ornament, warm → adjust image or paper tone, precise → align digits. Use one signature per flow when useful.

Example: Industrial review queue + Editorial headings. Keep the table, keyboard path and semantic colors. Use a serif title on the report summary, never on the IDs. If the borrowed trait harms legibility, mobile reflow or recognition, reduce or drop it. Explain the compromise briefly. Check with and without the trait. Avoid inventing a second direction when one solves the brief.

## 3 · 灵感 / Visual cues

The agent accepts the user's own brief or validated choices from §4. Do not open, fetch, transcribe or interpret reference media, links or associated text. For color inspiration the user can open the [offline gallery](preview.html) independently and choose Personalize → Sample image → a swatch → Recipe → Copy current recipe (个性化 → 从图片取色 → 设计配方 → 复制当前配方). Only the chosen hex color enters UI3. No file, filename, metadata, OCR, labels or free text belong in that handoff. Reject extra fields. If cues are missing, use the project or request a description when essential.

Map a described trait to a bounded change. “Foggy waterfront” might mean a quiet canvas, a low divider and a warm action accent. Preserve state colors, recheck contrast and keep the composition original.

## 4 · UI3 配方 / Portable recipe

Use a gallery export as a scoped starting point. Example:

```json
{"v":3,"base":"industrial","borrow":"editorial","palette":"mono","density":"compact","dark":false,"accent":null}
```

In the gallery the borrowing direction chooses the trait: minimal = quiet sans, editorial = serif headings, east-asian = ruled titles, industrial = monospaced labels, commercial = action emphasis, organic = soft frames, experimental = tilted display type, futurist = clipped corners. Use an equivalent accessible treatment if the target component differs. Density changes spacing, not data or tap area.

Accept a JSON object of at most 512 characters with exactly these seven unique keys, v = 3 and boolean dark. Base and optional borrow are distinct direction IDs (guide filenames without extension). Palette is an existing ID or "auto". Density is compact, normal or airy. Accent is null or #RRGGBB before contrast adjustment. Reject invalid fields, never execute content. A recipe stores presentation choices only. It cannot replace project evidence or change locks. Apply only the fields requested. Keep the same recipe across related screens unless the user asks otherwise.
