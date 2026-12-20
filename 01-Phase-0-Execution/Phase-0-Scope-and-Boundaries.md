# Phase 0 Scope and Boundaries

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T002` |
| Work package | `WP-01` |
| Deliverable | `DEL-P0-001` — Phase 0 scope and alignment record |
| Dependency | `P0-T001` — approved |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Scope-and-Boundaries.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Scope-and-Boundaries-v1.0.md` |
| Supersedes | `Phase-0-Scope-and-Boundaries.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Scope-and-Boundaries-v1.0.md`) |

## Source basis

| Source | Reference |
|---|---|
| Master baseline | `07-Reference-and-Standards/Master_Roadmap_V2_0_Engineering_Baseline_AR.docx` — Master Roadmap V2.0, baseline 12 Nov 2026 *(historically created against initial `sources/` mirror)* |
| WBS | `00-Governance/WBS_v1.3.md` (`GOV-P0-WBS-001`, `V1.3`, `Approved`) *(historically created against `V1.2`; prior baseline preserved in `00-Governance/Archive/WBS_v1.2.md`)* |
| Backlog task | `00-Governance/Backlog_v1.7.md` (`GOV-P0-BKL-001`, `V1.7`, `Approved`) — `P0-T002` *(historically created against `V1.2`; prior baselines preserved in `00-Governance/Archive/`)* |

## Phase 0 objective

Phase 0 establishes roadmap governance and prepares the working environment. It creates a controlled work system that preserves knowledge, supports traceability from objectives to evidence, and separates private working details from sanitized public portfolio outputs.

The phase provides the governance foundation for all later projects. Technical system construction does not begin until the required work-management, documentation, evidence, and approval controls are established and reviewed.

## In-scope items

Phase 0 includes the following work:

1. Align the Phase 0 scope, boundaries, reference baseline, versions, and deliverables with Master Roadmap V2.0.
2. Establish the private repository structure, work-management approach, documentation system, and version-control rules.
3. Prepare and review the five project charters for P1–P5, including their scope, dependencies, risks, deliverables, and acceptance criteria.
4. Prepare the required documentation templates and registers, including experiment/review logs, ADRs, risks, decisions, incidents, tests, and post-project learning reviews.
5. Establish repository policy and the separation between private working material and sanitized public outputs.
6. Create and review the Risk Register, Decision Register, change-control process, and Competency Matrix/evidence framework.
7. Define Phase 0 requirements, acceptance criteria, traceability records, QA checks, confidentiality checks, and the Evidence Index.
8. Conduct the Gate G0 evidence review, record its decision and corrective actions, and prepare Phase 1 transition inputs. Phase 1 may begin only after an approved Gate G0 decision.

## Out-of-scope items

The following are explicitly outside the scope of Phase 0:

1. Building the multi-system technical lab or deploying the SIEM.
2. Implementing the technical projects P1–P5.
3. Performing Phase 1 technical-learning activities or installing Phase 1 tools for the purpose of starting technical learning.
4. Treating document preparation or the mere existence of files as evidence that Gate G0 has passed before the documents and evidence have been reviewed and accepted.

## Acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Document the Phase 0 objective, scope boundaries, and out-of-scope items. |
| Acceptance criterion | The objective, in-scope items, and out-of-scope items are documented and consistent with the Master Roadmap. |
| Evidence | This file: `01-Phase-0-Execution/Phase-0-Scope-and-Boundaries.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata & pointer reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T002` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata, removes stale `V1.2` source-basis pointers (`L18`–`L20`), and cleans pending-approval footer wording without altering the approved Phase 0 objective, in-scope items, or out-of-scope exclusions. This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T002` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T002` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `60dfb01` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T002` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header/footer to match `Done` status in `Backlog_v1.7.md`, added `Private` classification and control metadata, replaced stale `L18`–`L20` `sources/` pointers (including `WBS_v1.2.docx`) with canonical baselines, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
