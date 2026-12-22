# Ticket

Turn a rough idea, bug report, branch diff, or `.local/` spec into a short, human, implementation-ready ticket in the issue tracker the project uses.

Open the task list with 4 phases: Discover, Draft, Confirm, Create.

## Default target

Take the project and optional label from what Joao said or from `~/.config/jstack/config.json` when it exists, under `defaultProject` and `defaultLabel`. If neither gives the project, ask once. Never use placeholder values.

## Phase 1: Discover

1. Find the tracker connection the harness offers, through MCP or a CLI. With none, stop after Draft and return the ticket as text.
2. Confirm the target project, the label if any, and the issue type (task, bug, story or sub-task, when the tracker has types).
3. Read the project's real issue types and required fields when using a non-default project or a custom field. Never guess field IDs or allowed values.
4. Search the project, narrowed by label when there is one, for recent related tickets to avoid duplicates and match its conventions.
5. Ground the ticket in real context: read any `.local/` spec, parent ticket, or affected repo files Joao referenced. Never fabricate metrics, endpoints, or undecided contracts (mark undecided dependencies as pending).

## Phase 2: Draft

Write the ticket directly and apply the `jovic-voice` skill to the final text.

Keep the ticket short and human. Suggest this two-section format, unless Joao or the project uses another:

- **Length budget:** target 400 to 900 characters total (hard cap around 1,000 characters unless a necessary table or Mermaid diagram is included).
- **Summary:** short, action-oriented, specific to the deliverable.
- **`## Context`:** 1 short paragraph (2 to 4 sentences) stating the problem or goal and high-level change.
- **`## Acceptance Criteria`:** 3 to 5 short checkable bullets of observable outcomes without repeating `Context`.

Anti-changelog and formatting rules:
- Never dump the diff into the ticket: leave out internal URLs, long lists and implementation details unless that exact detail is the requirement.
- Use Markdown tables or Mermaid diagrams only when they genuinely clarify a contract, state matrix, or flow. Never add them as filler.
- Active voice, plain words, zero em dashes, zero bold-label lists, zero AI filler or staged closers.

## Phase 3: Confirm

Never write to the tracker without explicit user approval. Present the exact preview first:

- Project, Issue type, Summary, Parent (if any), Priority, Labels, Links (if any), and full Description (`## Context` and `## Acceptance Criteria`).
- Note any potential duplicate found in the search.
- Ask the user to approve, edit, or cancel.

## Phase 4: Create

Only after explicit approval:
1. Create the ticket with the verified fields, including the default label, when there is one, and any requested labels.
2. Add any requested links to other tickets.
3. Reply with the clickable Markdown link to the ticket, using the URL the tracker returned, and any fields left blank for triage.
