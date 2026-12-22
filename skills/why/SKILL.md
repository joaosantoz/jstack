---
name: why
description: Find out why something was built this way, from commits, PRs, MRs, tickets and docs. Use how for what the code does.
disable-model-invocation: true
---

# Why

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Answer motivation, regression, and design-rationale questions from the historical record, not by inventing reasons from the current source alone.

## Steps

1. Locate the exact symbol, file, config, or behavior in the repo (`git log -S`, `git log -L`, `git blame`).
2. Read the introducing commit and every substantive follow-up commit message (including ticket IDs like `ABC-123`).
3. Pull linked context when available:
   - MR or PR discussions via `glab mr list --all --search <ticket-or-words>` / `glab mr view <iid> --comments`, or `gh pr list --search <sha-or-ticket> --state all` / `gh pr view <pr> --comments` on GitHub.
   - Tickets, via the issue tracker connection.
   - ADRs and specs, via the wiki or docs connection.
4. Distinguish strictly between:
   - **What the record states** (cite exact commit SHA, MR `!iid` or PR `#number`, ticket ID, or doc link).
   - **Inferences** (explicitly labeled as inference when deduced from code structure).
   - **What the record does not answer** (state gaps plainly instead of guessing).

**Reply:** direct answer first, chronological evidence trail (commits/MRs/tickets), labeled inferences if any, and explicit gaps in the record.
