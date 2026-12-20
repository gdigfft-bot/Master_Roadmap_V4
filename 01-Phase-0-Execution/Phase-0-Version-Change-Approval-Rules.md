# Phase 0 Version, Change, and Approval Rules

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T003` |
| Work package | `WP-01` |
| Deliverable | `DEL-P0-001` — Phase 0 scope and alignment record |
| Dependency | `P0-T002` — Done |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Version-Change-Approval-Rules-v1.0.md` |
| Supersedes | `Phase-0-Version-Change-Approval-Rules.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Version-Change-Approval-Rules-v1.0.md`) |

## Source basis

| Source | Reference |
|---|---|
| Master baseline | `07-Reference-and-Standards/Master_Roadmap_V2_0_Engineering_Baseline_AR.docx` — Master Roadmap V2.0, baseline 12 Nov 2026 *(historically created against initial `sources/` mirror)* |
| WBS | `00-Governance/WBS_v1.3.md` (`GOV-P0-WBS-001`, `V1.3`, `Approved`) *(historically created against `V1.2`; prior baseline preserved in `00-Governance/Archive/WBS_v1.2.md`)* |
| Backlog task | `00-Governance/Backlog_v1.7.md` (`GOV-P0-BKL-001`, `V1.7`, `Approved`) — `P0-T003` *(historically created against `V1.2`; prior baselines preserved in `00-Governance/Archive/`)* |

## 1. Version-control rules

1. Every controlled document has a stable name, document ID where applicable, version, status, repository location, and source/baseline reference.
2. Use the format `V<major>.<minor>` for controlled baseline versions, consistent with `V2.0`, `V1.2`, and `V1.0` already used by the project documents.
3. Increment the **major** version for an approved change to scope, architecture, baseline purpose, deliverable structure, or other material content that changes downstream interpretation.
4. Increment the **minor** version for an approved clarification, correction, reconciliation, or controlled content improvement that does not change the approved scope or intent.
5. Do not overwrite an approved baseline without recording the change. Preserve the prior approved version as a historical reference and link the replacement to its change record.
6. Task IDs, WBS IDs, deliverable IDs, requirement IDs, and decision IDs remain stable. Do not silently reuse an ID; material scope changes require an explicit change record and impact review.
7. A version is not considered approved merely because a file exists or has been committed. Its review result and approval decision must be recorded with reviewable evidence.

## 2. Change-control rules

Every material change must have a change record containing:

- Change ID and date.
- Requester and responsible owner, where identified.
- Affected document(s), version(s), task(s), deliverable(s), or requirement(s).
- Reason and concise description of the proposed change.
- Impact on scope, dependencies, acceptance criteria, evidence, confidentiality, and downstream documents.
- Decision: Approved, Approved with Conditions, Rejected, or Deferred.
- Approver/reviewer and decision date.
- Implemented version, evidence path, and commit/reference when available.

The change procedure is:

1. Propose and describe the change.
2. Assess its impact on the Master Roadmap, WBS, Backlog, RTM, deliverables, and dependencies.
3. Record the proposed decision and any required corrective actions.
4. Obtain the required review and approval before applying a material change.
5. Update the affected controlled document with a new version and change-log entry.
6. Link the updated evidence and verify that affected task and deliverable references remain consistent.
7. Close the change record only after implementation and review are documented.

## 3. Approval rules

1. A document or task may be marked **In Review** when the work is complete and reviewable evidence is attached, but approval is still pending.
2. A task may be marked **Done** only after its acceptance criteria are met, evidence is linked, and the review/approval decision is recorded.
3. An approval record must identify the decision, reviewer/approver, date, affected version, evidence, and any conditions or corrective actions.
4. Approved exceptions must be recorded with their reason, impact, owner, and reassessment condition; an exception does not silently remove an acceptance requirement.
5. Gate G0 must not be recorded as Approved while a critical failure remains unresolved. Phase 1 may begin only after a documented approved Gate G0 decision.

## 4. P0-T003 acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Document version control, change control, and approval rules. |
| Acceptance criterion | Rules exist for version naming and for recording changes and their approvals. |
| Evidence | This file: `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata & pointer reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T003` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata, removes stale `V1.2` source-basis pointers (`L18`–`L20`), and cleans pending-approval footer wording without altering any normative rule in Sections `1`–`3` (operationalized alongside `04-Risk-and-Decision-Management/Decision-and-Change-Management-Process.md`, `GOV-P0-PRC-001` `V1.1`). This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T003` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T003` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `577bd53` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T003` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header/footer to match `Done` status in `Backlog_v1.7.md`, added `Private` classification and control metadata, replaced stale `L18`–`L20` `sources/` pointers (including `WBS_v1.2.docx`) with canonical baselines while keeping normative Sections `1`–`3` verbatim untouched, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
