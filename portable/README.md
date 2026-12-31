# Universal UI Design · 4.0.0

[中文说明](../README.md) · [English guide](../README.en.md) · [Native ZIP](https://github.com/lsjgg/universal-ui-design/releases/download/v4.0.0/ui-design-v4.0.0.zip)

[在线画廊 / Live gallery](https://lsjgg.github.io/universal-ui-design/) · [业务案例 / Cases](https://lsjgg.github.io/universal-ui-design/#expenses)

## 一行安装 / One-line install

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design
```

在目标项目运行，按提示选择工具和安装范围。仅 npx 入口需要 Node.js。Run in your project and follow the client and scope prompts. [CLI telemetry](https://skills.sh/docs/cli) is enabled by default. Set `DISABLE_TELEMETRY=1` to opt out. If the CLI is unavailable, use the ZIP or a local installer below.

For a direct Codex project copy / 直接复制到 Codex 项目（自动确认，请先备份本地修改）

```sh
npx skills add lsjgg/universal-ui-design --skill ui-design --agent codex --copy -y
```

## 选择入口 / Choose one route

1. **Native** · 有技能上传入口时，优先使用上面的独立压缩包。双击打开应只有一个 `ui-design/` 文件夹，里面直接是 `SKILL.md`、许可证和资源。Do not upload the repository ZIP as a skill. For example, [Claude](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills) documents folder ZIPs. In [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) or other clients, use an available skill import option and follow the format and workspace policy it shows. If imports are unavailable, use the chat route.
2. **Project or user** · 可访问文件的工具按下表选一个目录。解压后放置整个 `ui-design/`。Copy one complete folder, not a single Markdown file. Install in the filesystem used by the actual agent, including remote SSH, WSL, container or cloud workspaces. Reopen the session or refresh discovery. Avoid duplicate installations in multiple recognized roots.
3. **Rules** · 无原生技能入口时，合并一份精简规则。Use the optional rule formats below only when native discovery is unavailable.
4. **Chat** · 无法读本机文件时，复制 [中文短提示](prompt.zh.md) 或 [English brief](prompt.en.md)。For a personalized handoff open the [offline gallery](../ui-design/references/preview.html) from extracted files. Choose **带到其他 AI / Use in chat**, copy the prompt and add the task. Use with ChatGPT, Claude, Gemini, DeepSeek, Qwen, Kimi, Doubao, Grok or other text interfaces. This is a prompt, not an installation.

## 离线安装 / Offline install

Use the [full source archive](https://github.com/lsjgg/universal-ui-design/archive/refs/tags/v4.0.0.zip) for these optional local scripts. Run from its extracted root. No package manager, network, Python, Node or service is required to use the skill. Manual folder copying works if script execution is disabled.

```powershell
# PowerShell · list, preview, install and check one existing project folder
.\portable\install.ps1 -List
.\portable\install.ps1 -Target shared -Project "D:\path to project" -DryRun
.\portable\install.ps1 -Target shared -Project "D:\path to project"
.\portable\install.ps1 -Target shared -Project "D:\path to project" -Check
```

```sh
# POSIX shell · macOS, Linux, WSL or Git Bash
sh portable/install.sh --list
sh portable/install.sh shared --project "/path to project" --dry-run
sh portable/install.sh shared --project "/path to project"
sh portable/install.sh shared --project "/path to project" --check
```

把示例路径替换为已有项目目录，按表替换 `shared`。仅个人安装时，将 `-Project 路径` 换成 `-User`，或将 `--project 路径` 换成 `--user`。新版本不改用户已有的全局配置。遇到已有不同版本，先备份再手动合并完整目录。相同受管文件会跳过。

Replace the sample path and ID. For personal scope substitute `-User` or `--user` for the project argument and its value. No automatic overwrite, extra-file removal or edits to existing rules. A mismatch stops installation. Review local changes before upgrading. The check compares the managed files to this checkout. It does not query the client. Use one scope and ID per call.

## 目录与依据 / Locations and sources

Each product name links to the supporting documentation. The two columns are relative to the project and home respectively. Append `ui-design/SKILL.md` to the selected path. A dash means this installer does not offer that scope. The [registry](targets.tsv) lists 30 client profiles plus a shared route, not 30 independently tested products. Versions, feature gates, workspaces and tool permissions vary.

| ID | 产品及来源 / Product and source | 项目 / Project | 用户 / Home |
| --- | --- | --- | --- |
| `shared` | [Agent Skills (shared convention)](https://agentskills.io/specification) | `.agents/skills/` | `.agents/skills/` |
| `codex` | [Codex (legacy user path)](https://developers.openai.com/codex/skills/) | `.agents/skills/` | `.codex/skills/` |
| `claude` | [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `.claude/skills/` |
| `copilot` | [GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-skills) | `.github/skills/` | `.copilot/skills/` |
| `vscode` | [VS Code (Copilot)](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) | `.github/skills/` | `.copilot/skills/` |
| `gemini` | [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `.gemini/skills/` | `.gemini/skills/` |
| `cursor` | [Cursor](https://cursor.com/docs/skills) | `.cursor/skills/` | `.cursor/skills/` |
| `windsurf` | [Windsurf (legacy workspace)](https://docs.devin.ai/desktop/devin-local/customizations) | `.windsurf/skills/` | — |
| `devin` | [Devin Local](https://docs.devin.ai/desktop/devin-local/customizations) | `.devin/skills/` | `.config/devin/skills/` |
| `cline` | [Cline](https://docs.cline.bot/customization/skills) | `.cline/skills/` | `.cline/skills/` |
| `opencode` | [OpenCode](https://opencode.ai/docs/skills/) | `.opencode/skills/` | `.config/opencode/skills/` |
| `roo` | [Roo Code (legacy)](https://roocodeinc.github.io/Roo-Code/features/skills/) | `.roo/skills/` | `.roo/skills/` |
| `kiro` | [Kiro](https://kiro.dev/docs/skills/) | `.kiro/skills/` | `.kiro/skills/` |
| `trae` | [TRAE](https://docs.trae.cn/cli_skill) | `.trae/skills/` | `.trae/skills/` |
| `codebuddy` | [CodeBuddy](https://www.codebuddy.ai/docs/cli/skills) | `.codebuddy/skills/` | `.codebuddy/skills/` |
| `qoder` | [Qoder CLI](https://docs.qoder.com/cli/Skills) | `.qoder/skills/` | `.qoder/skills/` |
| `qwen` | [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/features/skills/) | `.qwen/skills/` | `.qwen/skills/` |
| `kimi` | [Kimi Code CLI](https://moonshotai.github.io/kimi-cli/en/customization/skills.html) | `.kimi/skills/` | `.kimi/skills/` |
| `antigravity` | [Google Antigravity](https://antigravity.google/docs/skills/) | `.agents/skills/` | `.agents/skills/` |
| `amp` | [Amp](https://ampcode.com/news/agent-skills) | `.agents/skills/` | `.config/agents/skills/` |
| `goose` | [goose](https://goose-docs.ai/docs/guides/context-engineering/using-skills/) | `.agents/skills/` | `.agents/skills/` |
| `pi` | [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) | `.agents/skills/` | `.agents/skills/` |
| `zed` | [Zed](https://zed.dev/docs/ai/skills) | `.agents/skills/` | `.agents/skills/` |
| `openclaw` | [OpenClaw](https://docs.openclaw.ai/tools/skills) | `.agents/skills/` | `.openclaw/skills/` |
| `junie` | [JetBrains Junie](https://junie.jetbrains.com/docs/agent-skills.html) | `.junie/skills/` | `.junie/skills/` |
| `vibe` | [Mistral Vibe](https://docs.mistral.ai/vibe/code/cli/skills) | `.vibe/skills/` | `.vibe/skills/` |
| `droid` | [Factory Droid](https://docs.factory.com/harness/skills) | `.factory/skills/` | `.factory/skills/` |
| `auggie` | [Augment Auggie](https://docs.augmentcode.com/cli/skills) | `.augment/skills/` | `.augment/skills/` |
| `kilo` | [Kilo Code](https://kilo.ai/docs/customize/skills) | `.kilo/skills/` | `.kilo/skills/` |
| `grok` | [Grok CLI](https://docs.grok.com/build/features/skills-plugins-marketplaces) | `.grok/skills/` | `.grok/skills/` |
| `hermes` | [Hermes Agent](https://hermes-agent.nousresearch.com/docs/user-guide/skills/bundled/software-development/software-development-hermes-agent-skill-authoring) | — | `.hermes/skills/` |

- **Codex** · 保留 `$ui-design`、`$skill-installer` 和原有目录。The `codex` personal profile preserves the original installer path. If CODEX_HOME is set, its existing directory is used in place of ~/.codex. Use `shared` for user-level .agents discovery on supported hosts. Do not install both.
- **其他客户端 / Other hosts** · Pick the named skill via its local picker or use a task description, e.g. “Use ui-design to refine this mobile form.” Claude Code supports `/ui-design`. Do not assume every client parses Codex syntax. Enable the feature only under your normal project trust and admin rules.
- **环境差异 / Limits** · These are default directory targets. If a client uses custom data roots, alternate harnesses or a different product generation, copy to the location displayed in its own settings. A local copy does not provision cloud accounts. Project files can be shared through version control, so review them before committing.
- **自检 / Smoke check** · Open the client's skills list, verify the exact source path, then request “Refine the button spacing only. Do not change the theme.” Check that unrelated UI remains unchanged. A successful copy alone does not prove invocation.

## 无原生技能时 / Rule and CLI fallback

Only copy or merge one appropriate file. These concise adapters guide behavior without importing the full reference library. Existing project files take precedence. No installer modifies them.

| Host | Optional route |
| --- | --- |
| Project instructions | Merge [RULES.md](RULES.md) into the supported AGENTS.md, CLAUDE.md, GEMINI.md or project instructions. |
| [Cursor rules](https://docs.grok.com/build/agents-window/rules) | Copy [ui-design.mdc](ui-design.mdc) to `.cursor/rules/ui-design.mdc` on versions supporting MDC. |
| [VS Code](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) | Copy [ui-design.instructions.md](ui-design.instructions.md) into `.github/instructions/`. Adjust the file glob if needed. |
| [Cline](https://docs.cline.bot/customization/cline-rules) | Use [RULES.md](RULES.md) as `.clinerules/ui-design.md` where supported. |
| [Continue](https://docs.continue.dev/customize/deep-dives/rules) | Use [continue.md](continue.md) as `.continue/rules/ui-design.md`. |
| [Aider](https://aider.chat/docs/usage/conventions.html) | From your project use `aider --read /path/to/portable/prompt.en.md` or the Chinese file. |

无文件权限时仅使用已提供的内容。设计灵感仅提供自己的描述或本地预览导出的 UI3 选项。无编辑权限时要求返回代码或补丁。无浏览器时区分静态检查与待执行的测试。聊天版不自动读取项目、外部指南或本地图片。

Without files, supply relevant project details. Use your own description or validated UI3 choices for inspiration. Without editing tools, ask for code or a scoped patch. Without a renderer, request static review plus manual checks. No chat handoff automatically reads a repository, private files or additional references.

## 维护 / Maintenance

`python maintenance/portable.py` checks the registry, rules, prompts and skill contents. `--test sh` or `--test ps` runs isolated project copies and user-path previews, tests conflicts and leaves the actual client installations untouched. Set UI_DESIGN_SH or UI_DESIGN_PS to select an available shell. `--zip NEW_FILE.zip` writes a single-folder archive, never overwriting an existing one. Use `node maintenance/handoff.cjs` with an existing Playwright setup to test the gallery handoff.

Verified discovery in local Codex and an isolated OpenCode CLI session. Other entries are documentation-based mappings tested at the filesystem level. The prompts are portable text. No claim of identical model output, native command support or successful cloud import across clients.
