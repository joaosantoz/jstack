---
name: jovic-help
description: Find out which jstack command fits what you want to do, and get a prompt ready to send.
disable-model-invocation: true
---

# Jovic help

Say which command fits and hand back a prompt to send. Do not start the task. Read the file of the command before recommending it, and trust that file over this table.

The default answer is `/jovic-mode <task>`: it picks the playbook and uses the other skills when a step needs them. Suggest another command only when Joao wants just that part.

| He wants to | Command |
| --- | --- |
| Do any task that needs rigor | `/jovic-mode` |
| Understand how something works | `/how` |
| Know why it was built this way | `/why` |
| Pick up the context of a topic | `/recall` |
| Settle the structure before the code | `/architect` |
| Compare several attempts at the same thing | `/arena` |
| Split work into parallel parts | `/swarm` |
| Try to break a PR, diff or design | `/interrogate` |
| See what a small change can break | `/blast-radius` |
| Clean comments out of a diff | `/no-comments` |
| Improve a prompt before sending it | `/sharpen` |
| Run large work that fits no playbook | `/figure-it-out` |
| Keep a log of the decisions of a long run | `/show-me-your-work` |
| Stop a mistake that agents repeat | `/correct` |
| Turn this session into skill improvements | `/reflect` |
| Shorten instructions written for agents | `/no-prose` |

Close calls:

- `/how` explains what the code does. `/why` explains the reasons.
- `/arena` gives everyone the same task. `/swarm` gives each one a different part.
- `/interrogate` attacks the change. `/blast-radius` looks at what is outside it.

Playbooks have no command. Name the work after `/jovic-mode`, such as "review this PR", "watch this PR", "resume this branch", "pause safely" or "write a ticket". The list is in `../jovic-mode/SKILL.md`.

**Reply:** the command, one line on why, and one prompt in a code block with the details he gave. With no task in the message, show the table and ask what he is working on. Reply in his language.
