# Triage labels

Canonical triage roles mapped 1:1 to tracker labels.

| Role | Label | Meaning |
|---|---|---|
| needs-triage | `needs-triage` | To evaluate with the owner. NEVER executed directly. |
| needs-info | `needs-info` | Waiting for information from whoever opened it |
| ready-for-agent | `ready-for-agent` | Fully specified, an agent can execute it without asking |
| ready-for-human | `ready-for-human` | Requires human implementation |
| wontfix | `wontfix` | Will not be done |

## Local labels (triage skills neither apply nor remove them)

| Label | Meaning |
|---|---|
| `needs-grilling` | A question-and-decision session is needed before planning or implementing. |
| `on-hold` | Wanted, waiting for the right moment. Stays OPEN and surfaces in every roadmap review. |
| `backlog` | Parked on purpose and CLOSED as "not planned" so it leaves the open list. Not abandoned: reopen when scheduled. Never surfaced in reviews unless the owner asks (`gh issue list --state closed --label backlog`). |

To park: `gh issue edit N --add-label backlog --remove-label on-hold` then `gh issue close N --reason "not planned"`.
