# UI audit · 模板感、设计 DNA 与视觉验收

Use only the relevant section. No mandatory tools. Work on trusted local fixtures with synthetic data. Never run sample source or fetch a page for a check. No browser → give static findings and list untested states. Report only actionable codes, file/slot numbers, measurements and retest scope.

## Template signals · 模板感

From the extracted folder with Node 18+ if available, run [audit.js](audit.js).

```sh
node ui-design/references/audit.js page.html theme.css
node ui-design/references/audit.js --json --strict page.html
```

Files are numbered from 1 in argument order. L is the line where the threshold was crossed. One finding per rule and file. Four card classes, nested cards, four pill cues, three gradients, two blurs, five distinct px radii, four shadows or a removed outline invite review. Keep purposeful repetition such as a product grid. Try one shared list for repeated actions. Check focus overrides with Tab.

A line-based heuristic for simple HTML and CSS, including single-line attributes. Dynamic components, multiline tags, cascade and computed values can be missed. Use rendered markup for frameworks. PASS means no matched signals. WARN is advisory, never evidence of AI authorship. Exit 0 by default, 1 on warnings with opt-in strict mode, 2 on SKIP or input error. Limit 50 local files, 1 MiB each.

## Rendered checks · 视觉验收

Use [verify.js](verify.js) from a CommonJS location in an existing Playwright test. It runs [inspect.js](inspect.js) read-only. Supply your own trusted pages in equivalent settled states. This example checks both widths. Adapt the selectors and fixture setup to the product.

```js
const {verify} = require('./ui-design/references/verify.js')
for (const width of [1280, 375]) {
  for (const page of [reference, candidate]) {
    await page.setViewportSize({width, height: 800})
    await page.evaluate(() => document.fonts.ready)
  }
  const scope = {theme:'light', selectors:['main h1', 'button.save']}
  const before = await verify(reference, scope)
  if (before.incomplete) throw Error('Check reference coverage')
  const after = await verify(candidate, {...scope, baseline:before.snapshot,
    locks:['font','ink','radius'], geometry:true, tolerance:2})
  console.log(width, after.status, after.issues.slice(0, 8))
  if (after.incomplete || after.status === 'FAIL') throw Error('Review UI')
}
```

For a single screen use `await verify(page)`. Repeat after keyboard focus, a long value and error recovery. Review page overflow, clipping, target size, naming and simple contrast. Element indices use the [inspection query](inspect.js). For pixel regression, pair with the project's existing Playwright Test assertion on a stable, sanitized region, e.g. `await expect(panel).toHaveScreenshot('summary.png')`. Only use approved baselines and authorized storage. Never auto-update snapshots. Without a pixel assertion, report DOM measurements only.

## Design DNA · 漂移对照

Pair up to 24 unique selectors in the same order and state. Use identical browser, fonts, zoom, theme (default/light/dark), viewport and device scale. Use a project-approved reference. Compare slots by zero-based position. Keep snapshots in memory unless asked. Style codes are equality markers, not recoverable design tokens. Inspect changed fields locally.

- Exact fields are ink, surface, font, size, weight, leading, radius and padding. Height and optional box (x, y, width, height) tolerate 2 CSS px by default. Enable geometry only for unchanged regions.
- FAIL marks page overflow or a changed explicit lock. WARN flags other differences and heuristics. SKIP marks incomplete coverage, including missing or ambiguous slots, incompatible baselines and inspection limits. Always check `incomplete`, including on FAIL. A null DNA result means no baseline.
- PASS covers only executed checks. Verify complex backgrounds, keyboard flow, real device access and business behavior separately. See [quality](quality.md).
