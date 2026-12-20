# 01 - Phase 0 Execution | تنفيذ المرحلة صفر

## 1. Purpose | الغرض

This directory contains Phase 0 execution records, foundational governance policies, formal review/approval reports, secret-scanning verification outputs, and archived prior execution snapshots (`DOC-P0-SYS-001 V1.2`, Section 4.3).

## 2. Scope | النطاق

Authoritative artifacts maintained in this directory:
- **Foundational Phase 0 Records & Policies (`WP-01`-`WP-03`):** `P0-T001`-`P0-T010` and `P0-T013`-`P0-T014` (`Phase-0-Register.md`, `Phase-0-Scope-and-Boundaries.md`, `Phase-0-Version-Change-Approval-Rules.md`, `Phase-0-Repository-Verification.md`, `Phase-0-Folder-Structure-Checklist.md`, `Phase-0-Git-Workflow.md`, `Phase-0-Gitignore-Evidence.md`, `Phase-0-Secret-Scanning-Evidence.md` `V2.0`, `Phase-0-Private-vs-Public-Policy.md`, `Phase-0-Backup-Strategy.md`, `Phase-0-Traceability-Review.md`, `Phase-0-WBS-Backlog-Coverage-Review.md`), reconciled under `CHG-P0-001` (`d779bbf`) and `CHG-P0-002` (`5f38f21`).
- **Approval & Review Records:** `Phase-0-WBS-Approval-Record.md`, `Phase-0-Backlog-Approval-Record.md`, `Phase-0-P1-Charter-Approval-Record.md`, `Phase-0-Charters-Independent-Review.md`, `Phase-0-Charters-Integrated-Review.md`, `Phase-0-Documentation-System-Approval-Record.md`, and `Phase-0-Competency-Matrix-Review.md` (`GOV-P0-REV-COMP-001 V1.0`).
- **Secret-Scanning Evidence Artifacts:** `gitleaks-files.json` and `gitleaks-git.json` supporting `P0-T008` (`GOV-P0-SEC-001 V2.0`).
- **Archive (`Archive/`):** Read-only `V1.0` snapshots preserved byte-for-byte for all twelve remediated `WP-01`-`WP-03` execution records.

**SSOT Boundary Note:** Active `WBS` and `Backlog` baselines reside in `00-Governance/`, RTM/Acceptance/QA/Gate G0 records reside in `05-Evidence-and-Quality/`, and post-G0 schedules/tracking reside in `06-Project-Management/`. Final canonical placement for future deliverable `DEL-P0-012` remains deferred to `ACT-P0-007` prior to `WP-10`.

## 3. Execution Rules | قواعد التنفيذ

- Every task must carry a unique permanent ID (`P0-TXXX`) and link to a Work Package and deliverable.
- Every deliverable must satisfy documented acceptance criteria backed by verifiable evidence.
- Classification defaults to `Private` (`P0-T009`); archived snapshots in `Archive/` are strictly read-only.
- Phase 1 and Projects `P1`-`P5` technical implementation remain excluded from Phase 0 until Gate `G0` is formally approved.

## 4. Status | الحالة

Active - Phase 0 Execution Records Maintained (`WP-01`-`WP-08` execution records completed; Wave 1 `CHG-P0-001` and Wave 2 `CHG-P0-002` reconciled; `Run #2`, `ACT-P0-003`, and Gate `G0` Pending - Phase 1 / `P1`-`P5` Strictly Prohibited).
