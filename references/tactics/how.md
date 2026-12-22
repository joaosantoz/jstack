# How

Explain how a subsystem works from real source code without making edits. Use `why` when the question is about historical motivation or past design decisions.

## Steps

1. If the target is slightly ambiguous, state your exact interpretation in one line and proceed.
2. Spawn one read-only subagent. Line 1 of the brief:
   `Read <skill-dir>/references/worker.md before anything else.`
   and this brief:
   > Produce a concise, senior-engineer architectural walkthrough answering: <question>. Trace the real entry points, call flow, ownership/auth checks, persistence/contracts, and failure paths. Cite exact `file:line` references for every claim. Never invent callers or behaviors. Structure as: Overview, Request/Data Flow, Key Components and Ownership (table), Edge Cases and Gotchas.
3. Review the returned walkthrough for accuracy, trim filler, remove any em dashes, and present it cleanly. Include a small Mermaid flowchart or sequence diagram only when it materially clarifies multi-hop ownership or state flow.
