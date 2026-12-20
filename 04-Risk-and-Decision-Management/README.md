# 04 - Risk and Decision Management | إدارة المخاطر والقرارات

## 1. Purpose | الغرض

This directory contains the active Risk Register, the Decision and Change Management Process, formal `Tier 2`/`Tier 3` Change Request records (`CHG-*`), archived risk/process snapshots, and future detailed individual Architecture Decision Records (`ADRs/`) for **Master Roadmap V2.0** (`DEL-P0-007` and `DEL-P0-008`).

## 2. Management Components | مكونات الإدارة

- `Risk-Register.md` (`RSK-REG-P0-001`, `V1.1`, `Approved`, commit `d88f52f`) - Active `ISO 31000:2018` Phase 0 Risk Register
- `Decision-and-Change-Management-Process.md` (`GOV-P0-PRC-001`, `V1.1`, `Approved`, commit `0c90405`) - Decision lifecycle, 3-tier change control, auto-escalation rules, and exception governance
- Formal Change Request Records (`CHG-*`):
  - `CHG-P0-001-P0-T008-Secret-Scanning-Evidence.md` (Wave 1 - `d779bbf`)
  - `CHG-P0-002-Phase-0-Execution-Headers-Remediation.md` (Wave 2 - `5f38f21`)
  - `CHG-P0-003-Documentation-System-Wave3-Remediation.md` (Wave 3 - `d9b443a`)
  - `CHG-P0-004-Wave4-READMEs-and-WBS-Remediation.md` (Wave 4 - `ACT-P0-006`)
- `Archive/` - Read-only superseded snapshots (`Risk-Register-v1.0.md`)
- `ADRs/` *(On-Demand)* - Provisioned when the first detailed individual ADR is authored (`DOC-P0-TPL-003`)

**SSOT Boundary Note:** `00-Governance/Decision-Register.md` (`REG-P0-DEC-001 V1.2`) is the sole Master Decision Index (summary registry); full ADR details are never duplicated there (`DOC-P0-SYS-001 V1.2`, Section 4.3).

## 3. Risk Management Principles | مبادئ إدارة المخاطر

- Risks follow `ISO 31000:2018` with unique IDs (`RSK-*`), likelihood/impact ratings, accountable owners, treatments, and exclusive statuses (`Open | Mitigating | Monitoring | Accepted | Closed | Cancelled`).
- `Current Residual Risk` is never reduced based on unverified future plans.
- Any unresolved `Critical (16-25)` risk automatically blocks Gate `G0` approval (`GOV-P0-PRC-001` Sec. 8.2).

## 4. Decision Management Principles | مبادئ إدارة القرارات

- Significant decisions carry permanent non-reusable `ADR-*` IDs, documented options/rationale/consequences, and explicit Owner sign-off.
- Temporary decisions require explicit reassessment triggers and sunset criteria.
- Material changes follow `GOV-P0-PRC-001` (`Tier 2` auto-escalation, prior archival, and isolated QA review).

## 5. Execution Boundary | حدود التنفيذ

Classification defaults to `Private` (`P0-T009`). This directory manages planning and governance risks, decisions, and controlled changes during Phase 0; it does not authorize technical implementation of Projects `P1`-`P5`.

## 6. Status | الحالة

Active - Risk Register (`V1.1`), Decision & Change Management Process (`V1.1`), Formal Change Records (`CHG-P0-001`-`CHG-P0-004`), and Read-Only Archive Maintained (`DEL-P0-007` & `DEL-P0-008`; Gate `G0` Not Passed - Technical Implementation of `P1`-`P5` Strictly Prohibited).
