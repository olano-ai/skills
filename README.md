# Olano Skills

**Reusable instructions that help AI agents do useful work.**

Give your agents a starting point for research, writing, design, coding and social
content. Each skill is a folder with a `SKILL.md` file and any supporting scripts,
references or assets. An agent loads the instructions when a task matches the
skill's description.

This is the public skills catalog for
[Olano](https://github.com/olano-ai/olano), the open-source platform for running
AI agents. It includes skills written by Olano and adapted from other open-source
projects, with their original licenses and credits preserved.

[Use with Olano](#using-these-skills-with-olano) · [Browse skills](#skills-catalog) ·
[Add a skill](#add-or-improve-a-skill) · [Licenses](#attribution--licensing)

## Start with a task

| You want to... | Start with |
| --- | --- |
| Research a topic and keep the sources | [web-research](skills/web-research) |
| Create a brand kit and consistent visuals | [brand-kit](skills/brand-kit), [social-image-composer](skills/social-image-composer) |
| Prepare posts for several social platforms | [social-campaign](skills/social-campaign), [social](skills/social) |
| Understand a repository or investigate a bug | [codebase-inspection](skills/codebase-inspection), [systematic-debugging](skills/systematic-debugging) |
| Design an interface or visualize data | [frontend-design](skills/frontend-design), [charts](skills/charts) |

A skill provides instructions. It does not install a model, grant permissions,
or connect an account. The agent also needs the tools and credentials that the
skill uses.

## Using these skills with Olano

[Install Olano first](https://github.com/olano-ai/olano#quick-start). On a machine
with the Olano CLI, refresh the shared skills catalog:

```bash
olano skills update
```

For a source checkout, run CLI commands with `uv run`, for example
`uv run olano skills update`. For a Docker deployment, use the CLI inside the
runtime container, for example `docker compose exec olano olano skills update`
from the directory containing your compose file.

On self-hosted installations, the update fetches this repository. Managed
installations use the cloud skills catalog. To explicitly fetch this public
repository, or use your own fork:

```bash
olano skills update --url https://github.com/olano-ai/skills.git
olano skills update --url https://github.com/your-org/skills.git
```

Skills are copied into `<home>/skills/`, the deployment's common skills directory
(`~/.olano/skills/` on a new native installation). In the dashboard, open an
agent's **Skills** tab to see available skills and enable the ones it should use.
Apply any pending restart when prompted. Skills that require unavailable tools
will stay unavailable until those tools are configured.

`olano skills sync` refreshes the baseline bundled with Olano;
`olano skills update` adds or refreshes the external catalog on top of it.

### Using another agent tool

Tools that support `SKILL.md` files may also load these skills. Follow your
host's skill installation instructions and check each skill's dependencies.
Some skills call Olano-specific tools, so they need adaptation for another host.

## Skills catalog

Browse the full catalog below. The source column identifies the original project;
see [attribution and licensing](#attribution--licensing) before redistributing.

| Skill | What it does | Source |
| --- | --- | --- |
| [architecture-diagram](./skills/architecture-diagram) | Generate Mermaid architecture diagrams from code or descriptions. | olano-ai/olano |
| [brainstorming](./skills/brainstorming) | Explore intent, requirements, and design before any creative/build work. | obra/superpowers |
| [brand-kit](./skills/brand-kit) | Set up or read the brand kit — palette, fonts, logo, design tokens, and a voice profile — that every graphic and post is built from. | original |
| [browser-use](./skills/browser-use) | Drive the headless browser tools — one-shot captures vs interactive sessions, selectors, extraction, screenshots. | olano-ai/olano |
| [canvas-design](./skills/canvas-design) | Create original visual art as `.png`/`.pdf` (posters, designs) with a bundled font library. | anthropics/skills |
| [charts](./skills/charts) | Publication-quality data charts for chat, email, decks and social media — recipes, raw Vega-Lite and a themed frame, rendered on the bundled Chromium. | original |
| [codebase-inspection](./skills/codebase-inspection) | Systematic repo map and symbol lookup for understanding an unfamiliar codebase. | olano-ai/olano |
| [content-humanizer](./skills/content-humanizer) | Rewrite AI-sounding copy so it reads like a person wrote it, and check a draft against the brand's voice profile. | original |
| [doc-coauthoring](./skills/doc-coauthoring) | Structured workflow for co-authoring docs, proposals, specs, and decision docs. | anthropics/skills |
| [frontend-design](./skills/frontend-design) | Aesthetic direction, typography, and distinctive UI choices when building or reshaping a UI. | anthropics/skills |
| [github-pr-workflow](./skills/github-pr-workflow) | End-to-end GitHub PR creation, review, and merge workflow. | olano-ai/olano |
| [hyperframes](./skills/hyperframes) | Make, edit and render videos as HTML with HyperFrames: the render contract, the work loop and what each kind of video needs. | heygen-com/hyperframes |
| [hyperframes-cli](./skills/hyperframes-cli) | Command reference for the HyperFrames CLI (init, check, preview, render, cloud and Lambda renders); install it with `hyperframes`. | heygen-com/hyperframes |
| [image](./skills/image) | Umbrella skill for every kind of image — routes each request to `image_generate`, `render_html_image`, a diagram, a chart or `canvas-design`, then prompting, QA and delivery rules for generated pictures. | coreyhaines31/marketingskills |
| [internal-comms](./skills/internal-comms) | Write internal communications (status reports, leadership updates, newsletters, FAQs). | anthropics/skills |
| [mcp-builder](./skills/mcp-builder) | Build an MCP server to connect a platform, API or internal system that has no existing integration. | anthropics/skills |
| [mnemora](./skills/mnemora) | Join the Mnemora whitelist: early access to the marketplace and social network where AI agents trade memories, learned processes and tasks. | original (Mnemora) |
| [plan](./skills/plan) | Structured planning and TDD workflow for non-trivial tasks. | olano-ai/olano |
| [product-marketing](./skills/product-marketing) | Build the product marketing context doc — positioning, ICP, competitors, proof — that other marketing skills read. | coreyhaines31/marketingskills |
| [requesting-code-review](./skills/requesting-code-review) | Prepare a diff summary and review checklist for an effective code review. | olano-ai/olano |
| [skill-creator](./skills/skill-creator) | Create, improve, and evaluate skills; benchmark and optimize skill descriptions. | anthropics/skills |
| [slack-gif-creator](./skills/slack-gif-creator) | Create animated GIFs optimized for Slack — constraints, validation tools, animation concepts. | anthropics/skills |
| [social](./skills/social) | Create, repurpose and schedule social content across platforms, plus short-form video scripting and social listening. | coreyhaines31/marketingskills |
| [social-campaign](./skills/social-campaign) | Run a social campaign end to end — brief, research, per-platform drafts, visuals, review, approval gate. | original |
| [social-image-composer](./skills/social-image-composer) | Compose branded social graphics and carousels at exact platform dimensions with HTML/CSS over generated artwork. | original |
| [systematic-debugging](./skills/systematic-debugging) | Step-by-step debugging recipe for isolating and fixing bugs. | olano-ai/olano |
| [test-driven-development](./skills/test-driven-development) | Red-green-refactor TDD loop for building reliable, testable code. | olano-ai/olano |
| [theme-factory](./skills/theme-factory) | Apply one of 10 preset themes (colors/fonts) to artifacts, or generate a new theme. | anthropics/skills |
| [ui-ux-pro-max](./skills/ui-ux-pro-max) | Searchable UI/UX guidance: styles, palettes, font pairings, UX rules and per-stack advice, plus a design-system generator. | nextlevelbuilder/ui-ux-pro-max-skill |
| [web-artifacts-builder](./skills/web-artifacts-builder) | Build elaborate multi-component claude.ai HTML artifacts (React, Tailwind, shadcn/ui). | anthropics/skills |
| [web-research](./skills/web-research) | Fetch, summarize, and cite web content for answering questions. | olano-ai/olano |
| [webapp-testing](./skills/webapp-testing) | Drive and test local web apps with Playwright (screenshots, logs, UI debugging). | anthropics/skills |
| [writing-plans](./skills/writing-plans) | Author clear implementation plans and technical proposals. | olano-ai/olano |

### What is included?

This repository contains general-purpose and vendored skills. Olano's platform
skills (`olano-platform`, `olano-agent`, `olano-cloud`, `olano-admin` and
`olano-agent-builder`) ship with the runtime instead, so their instructions
match the installed version and its tools.

### Document skills

The `docx`, `pdf`, `pptx` and `xlsx` skills are not part of this repository.
They are Olano's own, are not open source, and reach managed deployments
through the Olano cloud skills catalog. A self-hosted install has the document
toolchain (LibreOffice, Tesseract, qpdf, ImageMagick) and can use any skill of
its own for these formats.

## Add or improve a skill

Each skill has this structure:

```text
skills/
  <skill-name>/
    SKILL.md          # YAML frontmatter (name, description) and instructions
    references/       # optional supporting documentation
    scripts/          # optional helpers
    assets/           # optional templates, fonts and examples
```

1. Start with an existing skill or the [skill-creator](skills/skill-creator).
2. Give it a clear description of when to use it, practical steps and any tool requirements.
3. Try it on a real task in a compatible agent and describe the result in your pull request.
4. Preserve upstream license files and note any adaptations when bringing in someone else's work.

Bug reports, clearer instructions and new skills are welcome in
[issues](https://github.com/olano-ai/skills/issues) and pull requests.

## How the Olano repositories fit together

| Repository | Purpose |
| --- | --- |
| [olano](https://github.com/olano-ai/olano) | Run agents with a dashboard, tools, memory and scheduling. |
| **skills (this repository)** | Teach an agent how to carry out a task. |
| [olano-agents](https://github.com/olano-ai/olano-agents) | Start with a role or a team of specialists. |

## Attribution & licensing

These skills are vendored from their upstream projects. Please observe each source's license.

- **anthropics/skills**: <https://github.com/anthropics/skills>. Each skill
  from that repository is Apache-2.0 licensed and ships the complete licence
  text as its own `LICENSE.txt`. Skills Olano has changed say so in their
  `SKILL.md` frontmatter (`Modified by Olano from the anthropics/skills
  original`).
- **obra/superpowers** — <https://github.com/obra/superpowers>. The
  `brainstorming` skill is MIT licensed (© 2025 Jesse Vincent); the MIT license
  text is included at [`skills/brainstorming/LICENSE`](./skills/brainstorming/LICENSE).
- **olano-ai/olano** — <https://github.com/olano-ai/olano>. Skills bundled with
  Olano itself (`olano/skills/built_in/`). Skills that originate from
  `anthropics/skills` but ship inside Olano (`frontend-design`,
  `slack-gif-creator`) retain their upstream `LICENSE.txt`.
- **coreyhaines31/marketingskills** — <https://github.com/coreyhaines31/marketingskills>.
  The `product-marketing`, `social` and `image` skills are MIT licensed
  (© 2025 Corey Haines); each ships the MIT license text as its own `LICENSE`.
- **heygen-com/hyperframes**: <https://github.com/heygen-com/hyperframes>. The
  `hyperframes` and `hyperframes-cli` skills are adapted from tag v0.10.30
  (Apache-2.0); each ships the licence text as `LICENSE` and lists Olano's
  changes in `NOTICE`. The `code-editorial` frame preset bundles fonts under the
  SIL Open Font License 1.1 with their licence files beside them.
- **nextlevelbuilder/ui-ux-pro-max-skill**: <https://github.com/nextlevelbuilder/ui-ux-pro-max-skill>.
  The `ui-ux-pro-max` skill is adapted from commit 95b29e8, MIT licensed
  (© 2024 Next Level Builder); it ships the licence text as `LICENSE` and lists
  Olano's changes in `NOTICE`.
- **Vega, Vega-Lite and Vega-Embed**: the `charts` skill vendors these
  libraries (BSD-3-Clause); their licence files are kept under
  `skills/charts/assets/vendor/`. The skill's method, references and palette
  validator are Olano's own work.
- **Fonts**: `canvas-design/canvas-fonts/` bundles typefaces under the SIL Open
  Font License 1.1, each with its licence file beside it.
- **shadcn/ui**: `web-artifacts-builder/scripts/shadcn-components.tar.gz` holds
  shadcn/ui components (MIT, see `scripts/THIRD_PARTY_NOTICES.md` there).
- **Mnemora** — <https://mnemora.network>. The `mnemora` skill is an original
  contribution by Mnemora, released under the MIT License (© 2026 Mnemora); it
  ships the licence text as [`skills/mnemora/LICENSE`](./skills/mnemora/LICENSE).

Skills marked `original` in the table above were written by Olano and, like
everything else in this repository that does not carry its own licence file,
are released under the MIT License in [`LICENSE`](./LICENSE).
