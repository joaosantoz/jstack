# jstack

A rigorous engineering workflow for coding agents, packaged as a set of skills. The main one, `/jovic-mode`, classifies the task, follows one playbook and checks the result against the real artifact.

## Made for one person

These skills are very tailored to how I work and to the tools I use every day. They call me by name, Joao, and carry my rules for code style, worktrees, commits and pushes. I run my agents (Claude Code, Droid and Devin CLI) in [Herdr](https://herdr.dev), often as bots with [herdr-bots](https://github.com/joaosantoz/herdr-bots).

They may not fit you as they are. Fork them, change the name and the rules, and keep what helps.

## Install

It needs Node.js.

```sh
git clone https://github.com/joaosantoz/jstack.git ~/jstack
node ~/jstack/install.mjs
```

The installer links each skill into `~/.claude/skills` (Claude Code) and `~/.agents/skills` (Droid and Devin CLI). It never replaces a skill that is already there. Keep the clone, because the links point to it.

Update with `git -C ~/jstack pull`, and run the installer again to link new skills.

## Use

Type `/jovic-mode` with the task. It picks the playbook and uses the other skills when a step needs them. Call one directly when you want only that part:

| You want to | Command |
| --- | --- |
| Do any task that needs rigor | `/jovic-mode` |
| Understand how something works | `/how` |
| Know why it was built this way | `/why` |
| Pick up the context of a topic | `/recall` |
| Settle the structure before the code | `/architect` |
| Compare several attempts | `/arena` |
| Try to break a PR | `/interrogate` |
| See what a small change can break | `/blast-radius` |
| Improve a prompt before sending it | `/sharpen` |
| Know which command to use | `/jovic-help` |

The others are `/swarm`, `/figure-it-out`, `/show-me-your-work`, `/no-comments`, `/correct`, `/reflect` and `/no-prose`.

Some steps use the `jovic-voice` skill, `glab`, `gh` or an issue tracker connection when they are available.

## Credits

jstack is heavily based on [pstack](https://github.com/cursor/plugins/tree/main/pstack), by Lauren Tan ([@poteto](https://github.com/poteto)). The router, the playbooks, the named principles and many of the tactics started there. If you use Cursor or want the full toolkit, go to the original.

Both projects use the MIT license.
