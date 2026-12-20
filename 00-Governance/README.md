# 00 - Governance | الحوكمة

## 1. Purpose | الغرض

This directory is the authoritative Single Source of Truth (SSOT) for program-wide governance baselines and master summary registers for **Master Roadmap V2.0** (`DOC-P0-SYS-001 V1.2`, Section 4.3).

## 2. Scope | النطاق

Authoritative artifacts maintained in this directory:
- `WBS_v1.4.md` (`GOV-P0-WBS-001`) - Active Phase 0 Work Breakdown Structure (`DEL-P0-003`)
- `Backlog_v1.7.md` (`GOV-P0-BKL-001`, `Approved`) - Active Phase 0 Execution Backlog (`DEL-P0-004`; `37/42` tasks `Done`)
- `Decision-Register.md` (`REG-P0-DEC-001`, `V1.2`, `Approved`) - Master Decision Index (`DEL-P0-008` summary registry; detailed individual ADRs reside in `04-Risk-and-Decision-Management/ADRs/` when created)
- `Competency-Matrix.md` (`GOV-COMP-001`, `V1.4`, `Approved`) - Competency & Evidence Framework (`DEL-P0-009`; `14/14` `Self-Assessed (Unverified)`, `Verified Level: TBD`)
- `Archive/` - Read-only superseded governance baselines (`WBS_v1.2`-`v1.3`, `Backlog_v1.2`-`v1.6`, `Decision-Register-v1.1`, `Competency-Matrix-v1.0`)

**SSOT Boundary Note:** Foundational repository policies reside in `01-Phase-0-Execution/`, Risk Register and Change Control records (`CHG-*`) reside in `04-Risk-and-Decision-Management/`, and Requirements/RTM/Acceptance/QA baselines reside in `05-Evidence-and-Quality/`.

## 3. Security | الأمن

- Classification defaults to `Private` (`P0-T009`).
- All governance records are maintained exclusively within the private repository (`origin/main`) with manual dual-scope `gitleaks` verification (`ADR-P0-SEC-001`).
- No credentials, secrets, PII, or production data are permitted.
- Superseded baselines in `Archive/` are strictly read-only.

## 4. Status | الحالة

Active - Approved Governance Baselines Maintained (Synchronized `2026-12-10` under `CHG-P0-004`; `WP-01`-`WP-08` closed in `Backlog_v1.7.md`; Gate `G0` Not Passed - Technical Implementation of Phase 1 and Projects `P1`-`P5` Strictly Prohibited).
