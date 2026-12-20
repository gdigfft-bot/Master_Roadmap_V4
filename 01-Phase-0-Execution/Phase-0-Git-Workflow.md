# Phase 0 Git Workflow

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T006` |
| Work package | `WP-02` |
| Deliverable | `DEL-P0-002` — Repository structure and policy |
| Dependency | `P0-T004` — Done |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Git-Workflow.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Git-Workflow-v1.0.md` |
| Supersedes | `Phase-0-Git-Workflow.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Git-Workflow-v1.0.md`) |

## Purpose

This document defines a repeatable Git workflow for reviewing changes, staging selected files, creating commits, pushing to the configured remote, and recording clear commit messages. The examples are procedural guidance; they were not executed in this local project mirror because the mirror does not contain Git metadata.

## Preconditions and safety checks

Before changing or publishing work:

1. Confirm the intended repository and current directory.
2. Confirm the current branch and working-tree state.
3. Confirm the configured remote before pushing.
4. Review the exact files that will be staged.
5. Do not stage secrets, credentials, private keys, real sensitive data, or unrelated files.
6. Do not force-push or rewrite shared history without an approved change record.

```bash
git rev-parse --show-toplevel
git status --short --branch
git remote -v
git branch --show-current
```

## 1. Review the working tree — `status`

Use `status` before and after each logical change:

```bash
git status --short --branch
```

Interpret the result before proceeding:

- `??` means an untracked file.
- `M` means a tracked file has been modified.
- `A` means a file is staged for addition.
- `D` means a tracked file is staged for deletion and requires explicit review.
- A clean working tree has no pending path changes after the branch header.

Inspect the intended diff before staging:

```bash
git diff --check
git diff -- <path>
```

## 2. Stage selected changes — `add`

Stage only the files belonging to the logical change. Prefer explicit paths:

```bash
git add <explicit-path>
```

Review the staged result:

```bash
git diff --cached --stat
git diff --cached --check
git diff --cached
```

If an unintended file was staged, unstage it without deleting the file:

```bash
git restore --staged <path>
```

Use `git add .` only after reviewing the complete working tree and confirming that no unrelated or sensitive file will be included.

## 3. Create a commit — `commit`

Commit only after the staged diff is correct:

```bash
git commit -m "docs(phase0): document Git workflow"
```

After committing, verify the recorded commit and remaining working-tree state:

```bash
git log -1 --oneline
git status --short --branch
```

## 4. Publish to the remote — `push`

Confirm the remote and branch before publishing:

```bash
git remote -v
git branch --show-current
```

For a first push of the current branch, set its upstream explicitly:

```bash
git push -u origin <branch-name>
```

For a branch that already has an upstream:

```bash
git push
```

When the approved repository workflow specifically uses `main`:

```bash
git push -u origin main
```

Do not push if the remote, branch, staged content, or authorization is unclear. After a successful push, record the commit hash and verify:

```bash
git log -1 --oneline
git status --short --branch
```

## 5. Commit-message rules

Use one commit for one logical change. The preferred format is:

```text
<type>(<scope>): <imperative summary>
```

Rules:

1. Use a type such as `docs`, `feat`, `fix`, `test`, `refactor`, or `chore`.
2. Use a short scope such as `phase0`, `governance`, or `repo` when it improves traceability.
3. Write the summary in the imperative mood, for example `document Git workflow`, not `documented Git workflow`.
4. Keep the summary concise and describe the result.
5. Do not combine unrelated changes in one commit.
6. Do not put secrets, tokens, passwords, or sensitive data in commit messages.

Examples:

```text
docs(phase0): document Git workflow
docs(governance): add scope acceptance record
fix(repo): correct README folder map
```

## 6. Standard repeatable sequence

For a normal documentation change:

```text
git status --short --branch
git diff --check
git add <explicit-path>
git diff --cached --check
git commit -m "docs(phase0): describe the change"
git push
git status --short --branch
git log -1 --oneline
```

Stop if any review shows an unexpected file, sensitive content, wrong branch, wrong remote, or failed command.

## Acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Document the Git workflow for add/commit/push/status and commit messages. |
| Acceptance criterion | Git steps are documented, repeatable, and supported by correct examples. |
| Evidence | This file: `01-Phase-0-Execution/Phase-0-Git-Workflow.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T006` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. The examples above remain procedural guidance and are not a claim that Git commands were executed in the initial local mirror. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata and removes stale pending-approval footer wording without altering the documented Git workflow. This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T006` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T006` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `547d3b9` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T006` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header and `L181`/`L185` footers to match `Done` status in `Backlog_v1.7.md`, added `Private` classification and control metadata, preserved procedural Git workflow Sections `1`–`6` verbatim, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
