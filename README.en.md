# Codex UI Design 2.0

[简体中文](README.md) · English · [MIT](LICENSE)

A Codex skill that starts with the task people need to complete. Eight design directions guide layout, type, color, material, motion and mood. Pick from 22 palettes or keep your existing brand and components.

![Field Journal in the Editorial layout with the Paris newsprint palette](preview.png)

## Try the offline gallery

[Download the source ZIP](https://github.com/lsjgg/codex-ui-design/archive/refs/heads/main.zip), extract it and open `ui-design/references/preview.html` in a browser. Keep the CSS and JS files beside it. No dependencies or server required.

- Switch to English at the top. The eight examples use the same fictional quarterly journal. Read a story, sort the archive, inspect cover guides or save an issue.
- Auto pairs a palette with each direction. Pick a specific palette to hold colors constant while comparing composition, type and interaction. Select Auto to restore pairing.
- Click swatches to copy color values. Expand the controls below them to see all 16 variables. Saved issues last only for the current preview.
- Version 2.0 keeps the original 12 palettes and adds Ink on rice paper, Kyoto dusk, Nordic mist, Paris newsprint, Lunar surface, Desert sunset, Midnight library, Spring garden, Tokyo streets and Monochrome.

## Install or upgrade

Ask Codex to install the skill.

```text
Use $skill-installer to install ui-design from https://github.com/lsjgg/codex-ui-design/tree/main/ui-design
```

For a manual install, put the extracted `ui-design` folder in `~/.codex/skills/` or the `skills` folder under your custom `CODEX_HOME`. Check that `skills/ui-design/SKILL.md` exists. Start a new conversation and restart Codex if the skill list has not refreshed.

**Upgrading from 1.x** — Back up customizations, review differences, then update the entire skill folder. Replacing only SKILL.md leaves out the guides and gallery assets. Existing palette IDs and values are unchanged. Replace any fixed list of 12 palettes in AGENTS.md with the optional snippet below.

## Three ways to work

| Mode | When to use it | Example |
| --- | --- | --- |
| Auto | Build directly, the default for new UI | `$ui-design Build a reconciliation screen for hundreds of daily entries. Prioritize discrepancies and unmatched items.` |
| Explore | Compare alternatives, three by default | `$ui-design Explore three directions for a museum page. Keep content fixed and compare hierarchy and interaction.` |
| Refine | Improve a specific part of an existing product | `$ui-design Refine long headings and mobile actions. Keep the brand, routes and behavior intact.` |

## Choose a direction

| Guide | Design decision |
| --- | --- |
| [Minimal](ui-design/references/minimal.md) | Align fields and use whitespace for quick scanning |
| [Editorial](ui-design/references/editorial.md) | Lead with a subject, a headline and a reading rhythm |
| [East Asian](ui-design/references/east-asian.md) | Use proportion and quiet space to frame a cultural object |
| [Industrial](ui-design/references/industrial.md) | Connect a selected record with its details and state |
| [Commercial](ui-design/references/commercial.md) | Explain terms, cost and the next action together |
| [Organic](ui-design/references/organic.md) | Organize discovery by place, light or season |
| [Experimental](ui-design/references/experimental.md) | Break one grid rule while keeping navigation clear |
| [Futurist](ui-design/references/futurist.md) | Keep controls stable around a central object |

The [skill entry](ui-design/SKILL.md) loads guidance on demand. Use the [palette index](ui-design/references/palettes.md) and [CSS variables](ui-design/references/palettes.css) separately if useful. Map only the selected palette into the product. These are light surfaces with optional dark navigation. A full dark mode needs separate design and contrast checks.

## Optional AGENTS.md rule

Merge this into your project or personal AGENTS.md, retaining other instructions.

```markdown
## Frontend UI design

- Use ui-design for new or revised interfaces, layouts, components and palettes. Skip logic-only, API-only and copy-only changes.
- Default to Auto for new work, Explore for alternatives and Refine for local edits. Honor explicit requests and existing branding.
- Choose by audience and task. Load only the relevant direction guides. Consider mood, layout, type, color, material and motion.
- Avoid unmotivated teal gradients, nested panels and decoration. Check readability, target widths, focus and key states.
```

[MIT License](LICENSE)
