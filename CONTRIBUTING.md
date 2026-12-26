# Contributing to Olano Skills

Bug reports, clearer instructions and new skills are all welcome. Small fixes can go straight to a
pull request.

## Folder layout

```text
skills/
  <skill-name>/
    SKILL.md          # YAML frontmatter (name, description) and instructions
    references/       # optional supporting documentation
    scripts/          # optional helpers
    assets/           # optional templates, fonts and examples
```

The `name` in the frontmatter must match the folder name:

```markdown
---
name: my-skill
description: "What the skill does and when an agent should use it."
---
```

Quote the description. An unquoted colon makes the YAML invalid.

## Add or change a skill

1. Start from an existing skill or use the [skill-creator](skills/skill-creator).
2. Say clearly when to use it, give practical steps and name any tools it needs.
3. Try it on a real task in a compatible agent.
4. If you adapt someone else's work, keep its license file, note your changes and add the project to
   [ATTRIBUTION.md](ATTRIBUTION.md).
5. Add a new skill to the catalog in the [README](README.md#skills-catalog) and update the count
   there.

Never commit keys, private data or real customer content.

## Open a pull request

Describe the task you tried, the agent you used and what happened. By contributing, you agree to
license your work under the [MIT License](LICENSE), unless the skill carries its own license.
