# Scenario checks · 2.5.0

Use a fresh context and the same model, settings and fixtures when comparing versions. Give the agent only the prompt and relevant project files. Keep acceptance criteria hidden during the run. Review the rendered result and diff, recording evidence or “not run”. These are test cases, not benchmark scores. Never use live personal data.

| Input prompt | Expected | Avoid | Acceptance evidence |
| --- | --- | --- | --- |
| Build a reconciliation tool for 500 daily records. | Auto, aligned source amounts and exceptions | decorative KPI wall | find a negative mismatch, keep units and row identity |
| Control a reading light from a phone. | reachable power and levels, visible offline state | hover-only action | disconnect, reconnect and recover setting |
| Launch a print studio with supplied artwork. | content-led hierarchy and one clear action | invented testimonials | original artwork and action visible at 320px |
| Add invoice details to an existing portal. | reuse header, spacing and theme | fresh visual identity | compare neighboring route and back navigation |
| Make only the secondary button quieter. | scoped Refine using current tokens | page redesign or new library | local diff, focus and disabled state remain clear |
| 仅修复手机长订单号挡住复制按钮。 | shrinkable text, intact button | data truncation or API change | 96-character input copies exactly |
| Explore three museum detail views. | same content and actions, two structural differences each | color-only swaps | compare order, placement and navigation |
| Redesign without changing brand violet. | preserve brand, repair contrast locally | forced palette replacement | token diff and rendered states |
| Add dark mode to a monitoring view. | surfaces, selection, focus, chart axes and warnings | inversion filter | inspect theme switch and selected alarm |
| Mix Chinese addresses, English SKUs and emoji. | wrapping, accessible full values | hidden overflow as a fix | narrow width plus 200% text check |
| Update only the server API timeout. | skip UI workflow | reading palettes or editing UI | no UI changes or style references |
| Audit a batch table with partial failure. | scope, counts, retry failed rows only | resubmitting successful rows | compare before and after selection and focus |

## Browser fixtures

Open [cases.html](cases.html) locally. It uses synthetic data. The partial-failure state is a deterministic UI simulation. It makes no service calls and does not measure backend performance. The clipped “before” label is a deliberate example, not a screenshot from another product.

Run `python maintenance/check.py` for palette integrity. For interactively rendered checks, use `node maintenance/browser.cjs` where Playwright and a Chromium browser already exist. Select an installed browser via `BROWSER_CHANNEL` if needed. The suite runs offline and mocks clipboard writes. It does not certify screen-reader behavior, actual touch hardware or browser zoom.
