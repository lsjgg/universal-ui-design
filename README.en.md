# Codex UI Design

[简体中文](README.md) · English · [MIT](LICENSE)

A Codex skill for choosing colors, layout and information density based on what people need to do. It offers 12 palettes and practical guidance on when to use a table, a reading layout or an independent card. It keeps existing brand and component conventions in place.

![Interactive palette browser showing the warm ochre theme on a sample project list](preview.png)

[Download the source ZIP](https://github.com/lsjgg/codex-ui-design/archive/refs/heads/main.zip), extract it and open `ui-design/references/preview.html` in a browser. Switch palettes on the same screen and click a swatch to copy its hex value. The preview works offline without dependencies. The skill and preview are written in Simplified Chinese.

## Install

Ask Codex to install the skill with this prompt.

```text
Use $skill-installer to install ui-design from https://github.com/lsjgg/codex-ui-design/tree/main/ui-design.
```

For a manual install, copy the extracted `ui-design` folder into `~/.codex/skills/` or the `skills` directory under your custom `CODEX_HOME`. Check that `skills/ui-design/SKILL.md` exists. Restart Codex if the skill list has not refreshed. If you already have a skill with this name, review the differences before replacing any local changes.

## Try it

```text
Use $ui-design for a reconciliation screen used hundreds of times per day.
Keep discrepancies, filters and bulk actions visible. Reuse our components.
```

```text
Use $ui-design for a mobile museum catalogue page.
Prioritize the object photo, period, material and provenance.
```

The first task favors a restrained gray palette and compact rows. The second favors warm ochre, generous spacing and prominent photography. Explicit design requests take priority, and localized changes should preserve the rest of the interface.

### Optional AGENTS.md rule

Append this section to your project or personal `AGENTS.md` to encourage automatic selection. Keep the rest of the file intact.

```markdown
## Frontend design

- Use the ui-design skill for new interfaces, redesigns, component styling and palette choices. Skip logic-only and copy-only changes.
- Follow explicit requests and established branding. When a new theme is needed, choose one based on audience, task and density. Reuse it across screens.
- Let content drive layout. Avoid default teal gradients, nested cards and decorative clutter. Check contrast, keyboard focus and target screen widths.
```

## Palette guide

| Theme | ID | Example use |
| --- | --- | --- |
| Sage green | `sage` | Research and performance reviews |
| Civic blue | `civic` | Public services and applications |
| Vermilion | `vermilion` | Institutional and commemorative pages |
| Space black and gold | `space` | Investor presentations and launches |
| Teal and coral | `coral` | Two-sided services and collaboration |
| Warm ochre | `ochre` | Museums and archives |
| Emerald | `emerald` | Nature and sustainability |
| Navy and gold | `navy` | Finance and legal services |
| Indigo | `indigo` | Engineering tools and consoles |
| Klein blue | `klein` | Creative brands and exhibitions |
| Twilight plum | `plum` | Culture and lifestyle |
| Morandi gray | `morandi` | Repetitive workflows and dense forms |

The [skill instructions](ui-design/SKILL.md) guide theme selection and hierarchy. Each [CSS palette](ui-design/references/palettes.css) supplies 16 custom properties for light surfaces and optional dark navigation. Map the chosen palette into your existing theme system and check contrast against the final backgrounds.

## License

Released under the [MIT License](LICENSE).
