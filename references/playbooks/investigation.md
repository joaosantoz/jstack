# Playbook: Investigation

Read-only analysis. Produce a cited explanation or decision-oriented recommendation without editing source files.

1. Trace the actual code, callers, tests, configs, and contracts in scope. For a live symptom, start from a log, trace, profile, heap dump or query plan and tie it to `file:line`. Call the cause a hypothesis until a second capture or probe confirms it. Use `how` for deep subsystem walkthroughs and `why` for decision history in commits, MRs, tickets, or docs.
2. Separate confirmed facts (with `file:line` or command evidence), agreed decisions, recommendations, and open questions.
3. If the question asks "are we sure?" or compares options, include a tradeoffs table and state your real judgment. Push back directly if the premise is flawed.
4. Run the reply through `jovic-voice` standards (concise, active voice, zero em dashes, zero filler).

If the investigation concludes with a code change, stop and wait for Joao's explicit request to implement, then route to `feature.md` or `bug-fix.md`.

**Reply:** conclusion first, evidence-backed breakdown (Overview / Flow / Ownership / Gotchas or Tradeoffs table), and open questions if any.
