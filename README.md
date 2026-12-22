# jstack

A rigorous engineering workflow for coding agents, packaged as one skill. It classifies the task, follows one playbook and checks the result against the real artifact.

## Made for one person

This skill is very tailored to how I work and to the tools I use every day. It calls me by name, Joao, and carries my rules for code style, worktrees, commits and pushes. I run my agents (Claude Code, Droid and Devin CLI) in [Herdr](https://herdr.dev), often as bots with [herdr-bots](https://github.com/joaosantoz/herdr-bots).

It may not fit you as it is. Fork it, change the name and the rules, and keep what helps.

## Install

Droid and Devin CLI read `~/.agents/skills`:

```sh
git clone https://github.com/joaosantoz/jstack.git ~/.agents/skills/jstack
```

For Claude Code, add a link:

```sh
mkdir -p ~/.claude/skills
ln -s ../../.agents/skills/jstack ~/.claude/skills/jstack
```

Update with `git -C ~/.agents/skills/jstack pull`.

## Use

Type `/jstack` or say "jstack" with the task. `SKILL.md` lists the playbooks and tactics.

- `references/playbooks/`: one file per kind of task, such as a feature, a bug fix or a review.
- `references/tactics/`: techniques a playbook calls when a step needs them.
- `scripts/decision-log.mjs`: the decision log for long runs. It needs Node.js.

Some steps use the `jovic-voice` skill, `glab`, `gh` or an issue tracker connection when they are available.

## Credits

jstack is heavily based on [pstack](https://github.com/cursor/plugins/tree/main/pstack), by Lauren Tan ([@poteto](https://github.com/poteto)). The router, the playbooks, the named principles and many of the tactics started there. If you use Cursor or want the full toolkit, go to the original.

Both projects use the MIT license.
