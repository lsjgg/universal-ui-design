# Universal UI Design

[简体中文](README.md) · English　　[Website](https://lsjgg.github.io/universal-ui-design/#home?lang=en) · [Gallery](https://lsjgg.github.io/universal-ui-design/#gallery?lang=en) · [UI checks](https://lsjgg.github.io/universal-ui-design/audit.html?lang=en) · [v4.0.0](https://github.com/lsjgg/universal-ui-design/releases/tag/v4.0.0) · [MIT](LICENSE)

**Give your UI a voice of its own.** This open-source skill helps Codex, Claude Code and other coding agents choose a layout for the task, follow your existing design system and catch visual regressions.

**One prompt, one refund posted backwards.** The receipt says −€86. The ledger says +€86. Would you start with the totals or compare the amounts next to the receipt?

[![Same-model expense review screens. Without the skill, the table footer shows a €172 discrepancy. With the skill, −86 and +86 appear side by side below the receipt.](comparison.png)](https://lsjgg.github.io/universal-ui-design/#compare?lang=en)

[Compare full-size screens](https://lsjgg.github.io/universal-ui-design/#compare?lang=en) · [Try the interactive case](https://lsjgg.github.io/universal-ui-design/#expenses?lang=en) · [Source without the skill](baseline.html) · [Source with the skill](guided.html)

<details>
<summary>Copy the original prompt and see how the samples were generated</summary>

```text
Design the expense review screen for a finance team. Show five travel claims in EUR, including a refund of −86.00 posted as +86.00 and a missing amount. Help the reviewer spot the error, check the evidence and flag the claim.
```

We ran the same model once in each of two independent contexts. A used no design skill. B loaded `ui-design` v4.0.0. Both were asked for a static English HTML/CSS screen with system fonts and no external assets. The same browser rendered the original outputs at 1200 × 800. Names, dates and other unspecified data are synthetic and vary between runs. Both found the €172 difference. This example illustrates a layout choice. It cannot establish performance across tasks.

</details>

### Install

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design
```

[Standalone ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip) · [Client guide](portable/README.md) · [Chat prompt](portable/prompt.en.md) · [skills.sh](https://skills.sh/lsjgg/universal-ui-design/ui-design)

Run this in the target project. Select a client and installation scope when prompted. Node.js and npx are needed only for this route. The [Skills CLI](https://skills.sh/docs/cli) collects anonymous installation telemetry by default. Set `DISABLE_TELEMETRY=1` to opt out. The ZIP and manual routes remain available.

## v4.0 · Which details make this screen feel generic?

[Try the interface checks](https://lsjgg.github.io/universal-ui-design/audit.html?lang=en). Restore the type and color of a billing total or check your own HTML and CSS locally. Input is never executed or uploaded.

| Question | What to check |
| --- | --- |
| Do we need all three layers of cards? | Find repeated or nested cards, pills, gradients, blur, radii and shadows. Get a line number and a suggested change. Keep purposeful repetition such as a product grid. Signals cannot identify authorship. |
| Did a local fix change the brand? | Pair components in matching states and viewports. Compare ink, surface, typography, radius, padding and height. Lock selected fields or opt into geometry checks with a tolerance. |
| Does the narrow layout still work? | Recheck overflow, clipping, focus, control names and contrast in an existing browser test. Missing targets and incompatible baselines mark coverage incomplete. |

```sh
node ui-design/references/audit.js page.html theme.css
```

[Automation examples and exit codes](ui-design/references/audit.md) · [Regression fixtures](maintenance/audit.cjs). The skill works on its own. Optional CLI checks use Node and browser checks reuse Playwright. The core is 3,380 bytes, about 752 tokens with o200k_base. Load guides on demand.

## One issue, three interfaces

These are working views of *Island Letters*, the same issue of the fictional *Field Journal* in the offline gallery. The content stays the same. The job changes.

![Three mobile views of Island Letters. An illustrated reading page, a proofing desk with crop guides and a graphic issue browser.](design-directions.png)

- **Read** — A reader sees the illustration, headline and opening lines in sequence. Navigation comes at a natural pause.
- **Proof** — An editor selects an issue, turns on cover guides and checks the crop against the publication details.
- **Browse** — A visitor recognizes each issue by its bold number and graphic motif, then switches topics from the bottom of the screen.

**Try it with the colors locked.** Extract the [skill ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip), open `ui-design/references/preview.html` and choose English. Pick a palette manually, then switch between **Editorial**, **Industrial** and **Experimental**. Holding the colors constant makes the changes in hierarchy and navigation easy to see. The gallery runs offline.

## Try a workflow with traceable data

| Case | Try it | Source |
| --- | --- | --- |
| [Travel expenses](https://lsjgg.github.io/universal-ui-design/#expenses?lang=en) | Filter mismatches, find a refund with the wrong sign, mark it reviewed and undo. Try the mobile selector. | [ECB reference rates for 31 December 2025](https://www.ecb.europa.eu/stats/exchange/eurofxref/shared/pdf/2025/12/20251231.pdf) and five synthetic claims. For demonstration only. |
| [Historical releases](https://lsjgg.github.io/universal-ui-design/#versions?lang=en) | Compare skill sizes and copy the install prompt for a specific tag. | [Actual releases from v2.0.0 through v3.6.0](https://github.com/lsjgg/universal-ui-design/releases). Sizes are uncompressed Git file bytes. |
| [A missing focus ring](https://lsjgg.github.io/universal-ui-design/#refine?lang=en) | Compare the old and new outlines. Use Tab and Space to toggle a saved state. | A reconstruction using the colors from [the actual v2.5.0 fix](https://github.com/lsjgg/universal-ui-design/commit/6228c26a2b465e5b7af0bbcbaa52593f88aa98d5). |

![The expense review workspace with a queue, conversion and signed difference](expenses.png)

**Share design** encodes the UI3 choices and language in the URL fragment, including the selected accent. It omits the source image, filename, case inputs and saved items. Sharing is manual. The standalone skill keeps its offline preview. The complete site and case studies are in the source archive.

## Give your agent a task it can design around

A useful brief tells the agent where people spend their time.

```text
$ui-design Build a reconciliation workspace for 500 daily transactions.
Help me spot discrepancies between the ledger and receipts, then review them one by one.
Keep my filters and scroll position when I switch records.
```

The reviewer should see **unmatched records first**. Place the two amounts side by side, keep the sign on each difference and put the review action nearby. If a welcome banner and four KPI cards push the table below the fold, they can go. Keep visual elements that distinguish an exception, express the brand or group independent actions.

| Design problem | How the skill approaches it |
| --- | --- |
| Every screen turns into the same dashboard | Choose from [14 layout patterns](ui-design/references/layouts.md) by task. Compare sources side by side, show selection scope for batch review and pace a long read around its content. |
| The new screen feels like a different product | Build a [design fingerprint](ui-design/references/identity.md) from the theme, adjacent screens and actual components. Identify type, row heights, colors and behavior that need to carry over. |
| A little personality could cost users speed | **Style fusion** gives one direction control of structure and borrows a single trait. Keep the industrial ledger and aligned figures, then use editorial type for the monthly report heading. |
| You like a photo but lack the design vocabulary | Describe its spacing, light or rhythm in your own words, or sample an accent offline and pass along the UI3 recipe. |
| The mockup breaks when real content arrives | Choose [quality checks](ui-design/references/quality.md) for long strings, missing values, negative amounts, partial failure, narrow layouts, keyboard focus and recovery. |

## Choose a workflow

The examples use `$ui-design` in Codex. Elsewhere, select the skill in your client or describe the task in plain language.

| Mode | When to use it | Example brief |
| --- | --- | --- |
| **Auto** | Build one solution directly | `Design a phone control for a reading lamp. Make brightness easy to adjust with one hand. Explain disconnects and restore settings on reconnect.` |
| **Explore** | Compare alternatives, three by default | `Design three views of the same museum object. Keep the photo, description and zoom. Vary reading order and action placement, then recommend one.` |
| **Refine** | Fix a specific problem without disturbing the rest | `Fix the long order ID that pushes Copy off the phone screen. Preserve the brand colors, routes and copy behavior.` |

For a **review without edits**, try `$ui-design Audit this checkout. Rank issues by impact, include reproduction steps and flag untested areas. Do not edit files.`

## Carry a design direction into your next screen

Choose independently from **8 visual directions and 22 palettes**. Each palette defines 16 color roles. The gallery supports 56 ordered pairs of primary and secondary directions. Choose the structure first, then the visual language.

| User goal | Directions to try |
| --- | --- |
| Scan or verify | [Minimal](ui-design/references/minimal.md) aligns fields for scanning. [Industrial](ui-design/references/industrial.md) connects the selected record with details and exceptions. |
| Read or observe | [Editorial](ui-design/references/editorial.md) sets the pace with type and imagery. [East Asian](ui-design/references/east-asian.md) frames an object with quiet space. |
| Decide or discover | [Commercial](ui-design/references/commercial.md) puts terms, cost and next steps together. [Organic](ui-design/references/organic.md) draws on place and season. |
| Remember or control | [Experimental](ui-design/references/experimental.md) gives a work one recognizable motif. [Futurist](ui-design/references/futurist.md) keeps controls stable around the main object. |

Choose **Personalize** in the gallery to borrow a trait or change density. Sample a local PNG, JPEG or WebP up to 10 MiB to estimate up to five color groups, warmth, tonal range and edge density. Choose Sample image → a swatch → Recipe → Copy current recipe. Only validated UI3 choices or your own description go to the agent. The source, filename, metadata and embedded words stay out of the prompt.

- **Across sessions** — Copy a UI3 recipe and apply it later. It stores visual choices without the image, filename or project data. Save it before refreshing.
- **Across tools** — Select **Use in chat** for an English or Chinese prompt that describes the current design. Include all 16 color variables when exact colors matter.
- **Across screens** — Existing conventions take priority. The project fingerprint stays in the current context unless you ask to record it.

[Full gallery screenshot](preview.png) · [Palette index](ui-design/references/palettes.md) · [CSS variables](ui-design/references/palettes.css) · [Status, charts and dark mode](ui-design/references/states.md)

## Install or upgrade

**One-line project install for Codex**. This selects Codex, copies the skill and accepts the CLI prompts. Back up customizations and avoid duplicating an existing user-level install.

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design --agent codex --copy -y
```

**In Codex**, send this prompt.

```text
Use $skill-installer to install ui-design from https://github.com/lsjgg/universal-ui-design/tree/main/ui-design
```

| Environment | Recommended route |
| --- | --- |
| Client with skill import | Download the [standalone skill ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip). Import or extract it as your client requires. |
| Claude Code, GitHub Copilot, Gemini CLI, Cursor and more | Find a single location in the [30 client profiles and shared path guide](portable/README.md). Copy the complete `ui-design` folder. |
| Editor with project rules | Merge the [short rule](portable/RULES.md) or use a client-specific template from the compatibility guide. |
| Chat only | Start with the [English prompt](portable/prompt.en.md) or [Chinese prompt](portable/prompt.zh.md). Add your task, style notes or relevant code. |

**No required runtime dependencies.** The [core instructions](ui-design/SKILL.md) load guidance on demand. Small fixes can skip the style guides, palettes and gallery. Codex and OpenCode have been tested for skill discovery. Other profiles were checked at the filesystem level. Capabilities depend on the host, model and permissions.

<details>
<summary>Command-line setup, existing Codex installations and optional automatic use</summary>

Extract the [full source archive](https://github.com/lsjgg/universal-ui-design/archive/refs/heads/main.zip) and run either command from its root. This example targets Claude Code. Replace the path with an existing project directory.

```powershell
.\portable\install.ps1 -Target claude -Project "D:\your project"
```

```sh
sh portable/install.sh claude --project "/path/to/project"
```

The installers support dry runs and file checks. They stop on conflicts. Use `shared` for `.agents/skills/`. Existing Codex UI Design users can keep `~/.codex/skills/ui-design/` or the `skills/ui-design/` folder under a custom `CODEX_HOME`. Back up custom changes and update the entire folder in place. Avoid duplicate copies. Open a new session or restart the client if needed.

For automatic use, merge the following section into your project or personal AGENTS.md while retaining existing rules.

```markdown
## Frontend UI design

- Use ui-design when creating, refining or auditing interfaces. Skip logic-only, API-only and copy-only work.
- Build directly for new work. Compare alternatives on the same content. Preserve existing branding, components and behavior for local fixes. Do not edit during review-only tasks.
- Choose structure by task and load style guidance as needed. For template signals, drift or visual checks use audit.md. Accept user descriptions or validated UI3 cues only. Check affected layouts, keyboard focus, contrast and data boundaries. Name untested areas.
```

</details>

## See what happens at the edges

Open [maintenance/cases.html](maintenance/cases.html) in the extracted source. Try cross-page selection, missing amounts and partial failures across 500 synthetic transactions. The Chinese-language examples also include a reading lamp that can disconnect and a before-and-after fix for long IDs. They run locally without touching real accounts or devices.

![Reconciliation fixture with long names, large amounts, negative values, missing receipts and partially failed reviews](maintenance/cases.png)

<details>
<summary>Verification tools and limits</summary>

- Run `python maintenance/check.py` from the repository root with Python 3.9+ to check palettes, variables, links and 1,286 contrast pairs using the standard library.
- With Node.js, Playwright and Chromium available, run `node maintenance/browser.cjs`, `node maintenance/personal.cjs` and `node maintenance/handoff.cjs` for the interface, personalization and chat export. Set `BROWSER_CHANNEL` to select an installed browser.
- Run `python maintenance/portable.py` to check the manifest, rules and prompts. See the [maintenance guide](portable/README.md) and [12 evaluation scenarios](maintenance/scenarios.md).
- Run `node maintenance/audit.cjs` for lint, drift, viewport, screenshot differences and recovery.
- Run `node maintenance/site.cjs` for local checks or append `--live` for the public site. No images or transactions are submitted.
- The optional [style sampler](ui-design/references/fingerprint.js) and [UI probe](ui-design/references/inspect.js) provide diagnostic hints. Real touch input, screen readers, zoom and complex backgrounds still need manual checks. Data fixtures exercise the UI, not server throughput.

</details>

[Changelog](CHANGELOG.md) · [MIT License](LICENSE)
