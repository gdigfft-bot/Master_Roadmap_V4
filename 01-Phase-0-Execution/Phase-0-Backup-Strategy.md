# Phase 0 Interim Backup Strategy

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T010` |
| Work package | `WP-02` |
| Deliverable | `DEL-P0-002` — Repository structure and policy |
| Dependency | `P0-T004` — Done |
| Decision basis | `ADR-P0-BACKUP-001` — Backup strategy, Approved — Temporary *(SSOT: `00-Governance/Decision-Register.md`)* |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Backup-Strategy.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Backup-Strategy-v1.0.md` |
| Supersedes | `Phase-0-Backup-Strategy.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Backup-Strategy-v1.0.md`) |

## Interim decision: GitHub Only

Under `ADR-P0-BACKUP-001`, the GitHub Private Repository is the current central copy for controlled Phase 0 work. This is an interim arrangement and must be reassessed before storing large lab data or large evidence collections.

The central copy is maintained through reviewed commits and pushes to the private repository. A local working copy is useful for recovery but is not treated as an independent backup because it may share the same device, account, or failure conditions.

## What the interim copy covers

The GitHub Private Repository is intended to hold:

- Controlled governance documents and Phase 0 execution records.
- Approved task evidence and reviewable Markdown outputs.
- Repository policy, registers, templates, and traceability records.
- Versioned changes that have been committed and successfully pushed.

Files must be committed and pushed before they can be considered present in the central copy. Uncommitted, untracked, ignored, deleted, or local-only files are not covered.

## Operating procedure

1. Keep detailed work in the private repository and follow the Git workflow documented in `Phase-0-Git-Workflow.md`.
2. Review the working tree and staged diff before every commit.
3. Exclude secrets and unsuitable local files using `.gitignore`, then run the required secret checks before pushing.
4. Create a meaningful commit for each logical change.
5. Push the commit to the configured private remote.
6. Confirm the push result and retain the commit hash in the relevant task evidence.
7. Periodically verify that required evidence exists in the remote copy and that the private repository remains accessible to the project owner.

## Known limitations of GitHub Only

This interim strategy does not provide:

- An independent second provider or offline copy.
- A tested restore procedure or measured recovery time.
- Protection for uncommitted, untracked, ignored, or local-only data.
- Protection against incorrect deletion, history rewriting, account loss, permission errors, or repository misconfiguration.
- A complete backup of large VM images, lab datasets, raw telemetry, or other artifacts that are not intentionally stored in Git.
- A committed Recovery Point Objective (RPO) or Recovery Time Objective (RTO).

Git history may preserve a sensitive value after a file is removed. Secret prevention and rotation remain required; backup status must not be used as a reason to commit secrets.

## Restore-test status

| Item | Status |
|---|---|
| Restore test performed | **Not Performed** |
| Restore evidence | None recorded |
| Recovery procedure validated | No |
| RPO/RTO measured | No |
| Backup approval state | Interim only |

The existence of a private GitHub repository, a successful push, or a commit hash must not be described as proof that restoration has been tested. The task remains compliant only when the absence of a restore test is stated explicitly until test evidence exists.

## Reassessment plan

Reassess the GitHub Only decision before any of the following:

1. Storing large lab images, raw telemetry, PCAPs, datasets, or other evidence that is unsuitable for ordinary Git storage.
2. Starting technical lab phases that generate material recovery requirements.
3. The repository grows enough to create storage, performance, cost, retention, or transfer concerns.
4. The project needs an independent provider, offline copy, retention policy, access recovery, or formal RPO/RTO.
5. Repository ownership, account access, organization policy, or GitHub availability changes.
6. A restore test, incident, data loss event, or failed push exposes a gap in the current arrangement.

The reassessment must record the options considered, data classes and sizes, retention needs, access controls, restore procedure, restore-test result, limitations, owner, and approved decision. No fixed future date is invented merely to fill the plan; the triggers above are the current reassessment conditions.

## Exit conditions for the interim strategy

The GitHub Only arrangement should not be treated as a sufficient long-term backup until the project has, at minimum:

- An approved independent backup or archival approach for material data.
- A documented restore procedure.
- A successful restore test with retained evidence.
- Defined retention, access, ownership, and recovery responsibilities.
- Recorded RPO/RTO or an explicit approved exception.

## Acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Document the interim backup strategy, the limitations of GitHub Only, and the reassessment plan. |
| Acceptance criterion | It is stated that GitHub is the interim central copy and that restoration has not been tested unless test evidence exists. |
| Evidence | This file: `01-Phase-0-Execution/Phase-0-Backup-Strategy.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T010` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. This strategy explicitly records GitHub Only as temporary (`ADR-P0-BACKUP-001` in `00-Governance/Decision-Register.md`) and the restore test as **Not Performed**; mandatory pre-`P1` reassessment and restore-test execution remain tracked separately under `ACT-P0-008` / `RSK-P0-002`. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata and removes stale pending-approval footer wording without altering any substantive backup disclosure or duplicating ADR details. This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T010` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T010` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `bdf49b0` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T010` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header and `L97`/`L101` footers to match `Done` status in `Backlog_v1.7.md`, added `Private` classification and control metadata with SSOT pointer to `Decision-Register.md`, preserved interim backup limitations and `Not Performed` restore-test disclosure verbatim, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
