---
name: sharpen
description: Make a prompt deeper before sending it. Returns the new prompt and does not run the task.
disable-model-invocation: true
---

# Sharpen

When Joao calls this skill directly, read `../jovic-mode/SKILL.md` first for the repository profile, the non-negotiables and delegation. Then follow only this skill, without starting a playbook.

Make Joao's prompt deeper, not bigger. Do NOT execute the task itself; hand back a stronger prompt he can run directly with `/jovic-mode`.

Before rewriting the prompt, answer four concrete points in tight bullets:

1. **Staff-engineer blind spot:** what an experienced engineer owning this subsystem would check or demand that the draft prompt did not mention (ownership, idempotency, rollback, generated contracts, edge cases, blast radius).
2. **Rawest source of truth:** which primary artifacts to read first instead of summaries (real migration SQL, OpenAPI spec, repository query, failing log, `git log`, ticket).
3. **Concrete methods and tools:** exact checks, commands, or jstack skills to use (build wrapper, health checks, `blast-radius`, `interrogate`, `architect`, characterization test).
4. **Outside proof of correctness:** what objective, runnable evidence proves the result works independently of the agent's own opinion.

Then write the **Rewritten prompt** inside a single copy-paste block:
- Keep it tight and specific.
- Instruct the agent to settle empirical forks with a quick prototype and recommend one option based on observed output.
- Leave product, contract, and ownership decisions that no experiment can settle explicitly for Joao.
