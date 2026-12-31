<a id="readme-top"></a>

<h1 align="center">
  <img src="docs/images/banner.png" alt="Olano Skills. Teach your agent a new job." width="100%">
</h1>

<div align="center">

**35 ready-made skills for research, writing, design, coding and social content.**

[![35 skills](https://img.shields.io/badge/skills-35-2b6cb0?labelColor=161614)](#skills-catalog)
[![License MIT](https://img.shields.io/badge/license-MIT-2b6cb0?labelColor=161614)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/olano-ai/skills?style=flat&color=2b6cb0&labelColor=161614)](https://github.com/olano-ai/skills/stargazers)
[![Clones](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Folano-ai%2Folano%2Fstats%2Fskills%2Fbadges%2Fclones.json&color=2b6cb0&labelColor=161614)](#clones)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-2b6cb0?labelColor=161614)](CONTRIBUTING.md)

[**Quick start**](#quick-start) · [**See a result**](#see-a-result) · [**Browse skills**](#skills-catalog) · [**Contribute**](#contributing)

</div>

A skill is a folder of instructions, with any scripts and references it needs. Your agent loads it
when a task matches. This is the public catalog for [Olano](https://github.com/olano-ai/olano), the
open-source platform for running AI agents. Other tools that read `SKILL.md` files can use many of
these skills too.

## Quick start

[Install Olano](https://github.com/olano-ai/olano#quick-start), then fetch this catalog:

```bash
olano skills update --url https://github.com/olano-ai/skills.git
```

1. In the dashboard, open an agent's **Skills** tab and enable the ones it should use.
2. Apply the pending restart if the dashboard asks for one.
3. Give the agent a matching task, for example:

> Make a bar chart of this week's sales and highlight our best seller.

<details>
<summary>Source checkout, Docker, managed deployments and your own fork</summary>

- **Source checkout:** `uv run olano skills update`
- **Docker:** `docker compose exec olano olano skills update`, from the folder with your compose file.
- **Managed deployment:** the update uses the Olano cloud catalog, so you don't need the URL.
- **Your own fork:** pass its address with `--url`.

Skills are copied into `<home>/skills/` (`~/.olano/skills/` on a new native installation).
`olano skills sync` refreshes the skills bundled with Olano. `olano skills update` adds this catalog
on top.

</details>

### Use another agent tool

Copy a folder from [`skills/`](skills) into your tool's skills directory. For Claude Code:

```bash
git clone https://github.com/olano-ai/skills.git olano-skills
mkdir -p ~/.claude/skills
cp -r olano-skills/skills/systematic-debugging ~/.claude/skills/
```

Check each skill's requirements first. Some call Olano tools and need changes to work elsewhere.

> [!NOTE]
> A skill only provides instructions. It does not install a model, connect an account or grant
> permissions. Read a skill before you enable it.

## See a result

The [charts](skills/charts) skill turned five numbers into this image. The data is made up.

<p align="center">
  <img src="docs/images/chart.png" width="704" alt="Bar chart titled Sourdough sells more than the next two loaves combined. Sourdough 412, rye 168, baguette 151, focaccia 96, brioche 74.">
</p>

You can [see the input and make it yourself](docs/images/README.md).

## Skills catalog

The source column names the original project. Check
[attribution and licensing](ATTRIBUTION.md) before you redistribute a skill.

### Research and writing

| Skill | What it does | Source |
| --- | --- | --- |
| [web-research](skills/web-research) | Fetch, summarize, and cite web content for answering questions. | olano-ai/olano |
| [doc-coauthoring](skills/doc-coauthoring) | Structured workflow for co-authoring docs, proposals, specs, and decision docs. | anthropics/skills |
| [internal-comms](skills/internal-comms) | Write internal communications (status reports, leadership updates, newsletters, FAQs). | anthropics/skills |
| [content-humanizer](skills/content-humanizer) | Rewrite AI-sounding copy so it reads like a person wrote it, and check a draft against the brand's voice profile. | original |

### Marketing and social

| Skill | What it does | Source |
| --- | --- | --- |
| [brand-kit](skills/brand-kit) | Set up or read the brand kit (palette, fonts, logo, design tokens and voice profile) that every graphic and post is built from. | original |
| [product-marketing](skills/product-marketing) | Build the product marketing context doc (positioning, ICP, competitors, proof) that other marketing skills read. | coreyhaines31/marketingskills |
| [social](skills/social) | Create, repurpose and schedule social content across platforms, plus short-form video scripting and social listening. | coreyhaines31/marketingskills |
| [social-campaign](skills/social-campaign) | Run a social campaign end to end: brief, research, per-platform drafts, visuals, review, approval gate. | original |
| [social-image-composer](skills/social-image-composer) | Compose branded social graphics and carousels at exact platform dimensions with HTML/CSS over generated artwork. | original |

### Images, charts and video

| Skill | What it does | Source |
| --- | --- | --- |
| [image](skills/image) | Umbrella skill for every kind of image: routes each request to `image_generate`, `render_html_image`, a diagram, a chart or `canvas-design`, then prompting, QA and delivery rules for generated pictures. | coreyhaines31/marketingskills |
| [charts](skills/charts) | Publication-quality data charts for chat, email, decks and social media: recipes, raw Vega-Lite and a themed frame, rendered on the bundled Chromium. | original |
| [canvas-design](skills/canvas-design) | Create original visual art as `.png`/`.pdf` (posters, designs) with a bundled font library. | anthropics/skills |
| [architecture-diagram](skills/architecture-diagram) | Generate Mermaid architecture diagrams from code or descriptions. | olano-ai/olano |
| [slack-gif-creator](skills/slack-gif-creator) | Create animated GIFs optimized for Slack: constraints, validation tools, animation concepts. | anthropics/skills |
| [visualize](skills/visualize) | Build an interactive, step-by-step 3D lesson that shows how something works, as one offline HTML file with cited sources. Installs about 100 MB on first use. | Aaryan1524/Visualize |
| [hyperframes](skills/hyperframes) | Make, edit and render videos as HTML with HyperFrames: the render contract, the work loop and what each kind of video needs. | heygen-com/hyperframes |
| [hyperframes-cli](skills/hyperframes-cli) | Command reference for the HyperFrames CLI (init, check, preview, render, cloud and Lambda renders); install it with `hyperframes`. | heygen-com/hyperframes |

### Web and interface design

| Skill | What it does | Source |
| --- | --- | --- |
| [frontend-design](skills/frontend-design) | Aesthetic direction, typography, and distinctive UI choices when building or reshaping a UI. | anthropics/skills |
| [ui-ux-pro-max](skills/ui-ux-pro-max) | Searchable UI/UX guidance: styles, palettes, font pairings, UX rules and per-stack advice, plus a design-system generator. | nextlevelbuilder/ui-ux-pro-max-skill |
| [antialgorithm](skills/antialgorithm) | Move past the first, most average idea in names, copy, posters and interfaces, with seeds and a check for SVG work. | mankidev/antialgorithm |
| [theme-factory](skills/theme-factory) | Apply one of 10 preset themes (colors/fonts) to artifacts, or generate a new theme. | anthropics/skills |
| [web-artifacts-builder](skills/web-artifacts-builder) | Build elaborate multi-component claude.ai HTML artifacts (React, Tailwind, shadcn/ui). | anthropics/skills |

### Planning and coding

| Skill | What it does | Source |
| --- | --- | --- |
| [brainstorming](skills/brainstorming) | Explore intent, requirements, and design before any creative/build work. | obra/superpowers |
| [plan](skills/plan) | Structured planning and TDD workflow for non-trivial tasks. | olano-ai/olano |
| [writing-plans](skills/writing-plans) | Author clear implementation plans and technical proposals. | olano-ai/olano |
| [codebase-inspection](skills/codebase-inspection) | Map an unfamiliar codebase, find callers by code structure, and change a pattern across many files with ast-grep. | olano-ai/olano |
| [systematic-debugging](skills/systematic-debugging) | Step-by-step debugging recipe for isolating and fixing bugs. | olano-ai/olano |
| [test-driven-development](skills/test-driven-development) | Red-green-refactor TDD loop for building reliable, testable code. | olano-ai/olano |
| [requesting-code-review](skills/requesting-code-review) | Prepare a diff summary and review checklist for an effective code review. | olano-ai/olano |
| [github-pr-workflow](skills/github-pr-workflow) | End-to-end GitHub PR creation, review, and merge workflow. | olano-ai/olano |

### Browsers, tools and more

| Skill | What it does | Source |
| --- | --- | --- |
| [browser-use](skills/browser-use) | Drive the headless browser tools: one-shot captures vs interactive sessions, selectors, extraction, screenshots. | olano-ai/olano |
| [webapp-testing](skills/webapp-testing) | Drive and test local web apps with Playwright (screenshots, logs, UI debugging). | anthropics/skills |
| [mcp-builder](skills/mcp-builder) | Build an MCP server to connect a platform, API or internal system that has no existing integration. | anthropics/skills |
| [skill-creator](skills/skill-creator) | Create, improve, and evaluate skills; benchmark and optimize skill descriptions. | anthropics/skills |
| [mnemora](skills/mnemora) | Join the Mnemora whitelist: early access to the marketplace and social network where AI agents trade memories, learned processes and tasks. | original (Mnemora) |

### Not in this repository

- **Platform skills** such as `olano-platform` and `olano-agent` ship with Olano, so they match the
  version you installed.
- **Document skills** (`docx`, `pdf`, `pptx` and `xlsx`) are not open source. Managed deployments get
  them from the Olano cloud catalog.

## Star history

[![Star history chart](https://api.star-history.com/svg?repos=olano-ai/skills&type=Date)](https://star-history.com/#olano-ai/skills&Date)

## Clones

<img src="https://raw.githubusercontent.com/olano-ai/olano/stats/skills/charts/traffic.svg" alt="Cumulative clones for olano-ai/skills since the first recorded day">

## Contributing

<a href="CONTRIBUTING.md"><img src="docs/images/contribute.png" alt="Add a skill. One folder with a SKILL.md is enough." width="100%"></a>

Fix a step that confused your agent, or add a skill for a job you do often. The
[contributing guide](CONTRIBUTING.md) shows the folder layout and what to check.

[Contributing guide](CONTRIBUTING.md) · [Open an issue](https://github.com/olano-ai/skills/issues) · [Olano](https://github.com/olano-ai/olano) · [Olano Agents](https://github.com/olano-ai/olano-agents) · [Olano Examples](https://github.com/olano-ai/examples)

Skills written by Olano are released under the [MIT License](LICENSE). Skills from other projects
keep [their own licenses](ATTRIBUTION.md).

<p align="right"><a href="#readme-top">Back to top ↑</a></p>
