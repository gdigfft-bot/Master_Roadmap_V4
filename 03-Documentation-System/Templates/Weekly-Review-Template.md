# Weekly Review Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-002`). Do **not** overwrite this master file with weekly records. Copy Sections 3–10 into a new ISO-week instance file under `06-Project-Management/Weekly-Reviews/` when active tracking starts.

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-002` |
| **Title** | Weekly Review Template |
| **Version** | `V1.1` |
| **Status** | `Approved` *(Validated via `DOC-P0-SMP-001` under `P0-T026`; reconciled under `CHG-P0-003`)* |
| **Classification** | `Private` (Default per `P0-T009`) |
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) |
| **Reviewer** | Independent QA Audit Function |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-05` / `P0-T023` |
| **Deliverable** | `DEL-P0-006` — Documentation system and templates |
| **Dependency** | `P0-T022` (`Done` — `9ae4a08`, `ead0685`) |
| **Submission Date** | `2026-12-10` |
| **Effective Date** | `2026-12-10` |
| **Repository Path** | `03-Documentation-System/Templates/Weekly-Review-Template.md` |
| **Supersedes** | `DOC-P0-TPL-002 V1.0` *(Archived at `03-Documentation-System/Archive/Weekly-Review-Template-v1.0.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Consolidate weekly progress across daily logs (`DELOG-*`), verify evidence completeness, assess risks/blockers and schedule variance, and lock prioritized objectives for the upcoming ISO week.
* **Target Save Location (Filled Instance):** `06-Project-Management/Weekly-Reviews/` *(Target directory — provisioned when active tracking starts / Post-G0; not yet created in Phase 0).*
* **Canonical Instance Filename:** `WREV-<YYYY>-W<WW>.md` using ISO 8601-1:2019 week numbering (e.g., `WREV-2026-W48.md`).
* **Authorized Scope Tokens:** Strictly `P0` (`WP-01`–`WP-10`), `P1`, `P2`, `P3`, `P4`, `P5`, or `FLG` (`Flagship`). Deprecated identifiers (`P7`, `P9`) are **strictly prohibited**.
* **Phase 0 Execution Boundary:** Creating or validating this template in Phase 0 does **not** authorize lab deployment or `P1`–`P5` execution prior to an `Approved` Gate **G0** decision (`P0-T040`) and `WP-10` closure (`P0-T041`–`P0-T042`).
* **Date, Time, and Timezone Standard (`ISO 8601-1:2019`):** Use `YYYY-MM-DD` for date ranges, `YYYY-W<WW>` for ISO week IDs, and explicit timezone timestamps (`YYYY-MM-DDTHH:MM:SS±HH:MM` or UTC `Z`) for scan/review timestamps.
* **Security & Evidence Discipline (`P0-T009`, `ADR-P0-SEC-001`, `ADR-P0-COMP-001`):**
  * Default classification is `Private`; strictly exclude secrets, credentials, production data, and PII.
  * **Current Control (`ADR-P0-SEC-001`):** Execute a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to committing. Automated Git pre-commit hooks are a planned future control and are **not** active.
  * Never mark tasks `Done` or upgrade competency levels without linked, verified artifacts.
* **Field Markers:** Complete all `[REQUIRED]` items factually; complete `[OPTIONAL]` items when applicable or mark `N/A`.

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Record Instance Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Record Document ID** `[REQUIRED]` | `WREV-<YYYY>-W<WW>` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-002` (`V1.1`) |
| **Version** `[REQUIRED]` | `V1.0` *(Append-only weekly snapshot; amendments logged in Section 9)* |
| **Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[OPTIONAL]` | `[Independent QA Auditor / N/A]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Active Phase / Work Packages / Projects** `[REQUIRED]` | `[e.g., Phase 0 (WP-05) / Project P1 — Authorized tokens: P0, P1–P5, FLG]` |
| **Repository Path** `[REQUIRED]` | `06-Project-Management/Weekly-Reviews/WREV-<YYYY>-W<WW>.md` |

---

## 4. Review Period and Executive Summary `[REQUIRED]`

| Parameter | Recorded Value |
|---|---|
| **ISO Week (`ISO 8601-1:2019`)** `[REQUIRED]` | `YYYY-W<WW>` |
| **Review Date Range** `[REQUIRED]` | `YYYY-MM-DD` to `YYYY-MM-DD` |
| **Review Timestamp (w/ Explicit Timezone)** `[REQUIRED]` | `YYYY-MM-DDTHH:MM:SS+03:00` |
| **Task Throughput Summary** `[REQUIRED]` | `Planned: [X] | Done (Verified): [Y] | In Review: [Z] | Blocked: [W] | Deferred: [D]` |
| **Schedule & Governance Health** `[REQUIRED]` | `[On Track / At Risk / Delayed]` |
| **Hardware Profile C & Safety Compliance Note** `[OPTIONAL / REQUIRED Post-G0]` | `[Summarize any staggered VM / Nmap fallback / P4 safety / P5 local-only RAG observations, or N/A]` |

---

## 5. Weekly Objectives `[REQUIRED]`

Track every objective committed at the start of the ISO week against verified outcomes:

| Obj ID | Planned Weekly Objective `[REQUIRED]` | Linked Task / Deliverable `[REQUIRED]` | Outcome (`Met` / `Partial` / `Missed` / `Deferred`) `[REQUIRED]` |
|---|---|---|---|
| `OBJ-01` | `[Primary weekly objective]` | `[Task / DEL ID]` | `[Outcome]` |
| `OBJ-02` | `[Secondary weekly objective or N/A]` | `[Task / DEL ID / N/A]` | `[Outcome / N/A]` |

---

## 6. Executed Activities and Observed Results `[REQUIRED]`

Consolidate all substantive activities completed during the review week with factual, measurable results:

| Date (`YYYY-MM-DD`) `[REQUIRED]` | Scope / Task ID `[REQUIRED]` | Activity Summary `[REQUIRED]` | Measurable Observed Result `[REQUIRED]` | Verified Status (`Done` / `In Review` / `In Progress` / `Blocked`) `[REQUIRED]` |
|---|---|---|---|---|
| `YYYY-MM-DD` | `[Task / Project ID]` | `[Concise factual summary of work performed]` | `[Concrete observed output or metric]` | `[Status]` |
| `YYYY-MM-DD` | `[Task / Project ID]` | `[Concise factual summary of work performed]` | `[Concrete observed output or metric]` | `[Status]` |

---

## 7. Verifiable Evidence and Cross-Reference Linkage `[REQUIRED]`

Link all Daily Experiment Logs (`DELOG-*`), Git commits, review reports, test cases, and deliverables backing Section 6:

| Artifact / Log ID `[REQUIRED]` | Artifact Type `[REQUIRED]` | Repository Path or Git Commit Hash `[REQUIRED]` | Verification Status `[REQUIRED]` |
|---|---|---|---|
| `DELOG-YYYY-MM-DD-<Scope>` | `Daily Experiment Log` | `06-Project-Management/Daily-Logs/...` | `[Approved / Draft]` |
| `[DOC / REV / Commit]` | `[Deliverable / Audit / Scan]` | `[Relative repo path or 7-char commit hash]` | `[Approved / In Review]` |

---

## 8. Issues, Risks, Lessons, and Next Steps `[REQUIRED]`

### 8.1 Open Issues, Blockers, and Risks `[REQUIRED]`
Document unresolved blockers, technical defects, Profile C capacity constraints, or newly identified risks. Explicitly write `None observed` if clear.

| Ref ID (`ISS-*` / `RSK-*`) | Issue / Risk Description `[REQUIRED]` | Impact (`Low` / `Medium` / `High` / `Critical` / `N/A`) | Corrective / Mitigation Action `[REQUIRED]` | Owner & Target Date `[REQUIRED]` |
|---|---|---|---|---|
| `RSK-<Scope>-<NNN>` | `[Describe issue/risk or write "None observed"]` | `[Impact / N/A]` | `[Actionable mitigation or N/A]` | `Mohammed (Owner)` / `YYYY-MM-DD` |

### 8.2 Governance, Learning, and Competency Notes `[OPTIONAL / REQUIRED Post-G0]`
* **Key Process / Technical Lesson Learned:** `[Concise lesson or N/A]`
* **Candidate Competency Evidence (`ADR-P0-COMP-001`):** `[List verified artifacts supporting future 00-Governance/Competency-Matrix.md updates — zero unsupported upgrades]`
* **Decisions Proposed / Reassessed (`ADR-*`):** `[Link detailed ADRs in 04-Risk-and-Decision-Management/ADRs/ or index rows in 00-Governance/Decision-Register.md, or None]`

### 8.3 Next Steps (Plan for `YYYY-W<WW+1>`) `[REQUIRED]`
Define prioritized actions, target dates, and dependencies for the upcoming ISO week:

| Priority (`P0`–`P2`) | Planned Next Step `[REQUIRED]` | Linked Task / Project `[REQUIRED]` | Dependency / Gate `[OPTIONAL]` | Target Date (`YYYY-MM-DD`) `[REQUIRED]` |
|---|---|---|---|---|
| `P0 / P1` | `[Highest-priority action for next week]` | `[Task / Project ID]` | `[Dependency or Gate]` | `YYYY-MM-DD` |
| `P1 / P2` | `[Secondary action or N/A]` | `[Task / Project ID]` | `[Dependency or None]` | `YYYY-MM-DD` |

---

## 9. Post-Finalization Amendment Log `[OPTIONAL — Append-Only]`

Use only if a factual correction is required after weekly finalization (`V1.0` remains immutable):

| Timestamp (`ISO 8601-1:2019 w/ TZ`) | Author | Section Amended | Reason & Correction Summary |
|---|---|---|---|
| `N/A` | `N/A` | `N/A` | `No post-finalization amendments recorded.` |

---

## 10. Instance Security Check and Sign-Off `[REQUIRED]`

* [ ] All `[REQUIRED]` sections (Date/Week, Objectives, Activities, Results, Evidence, Issues, Next Steps) are populated factually.
* [ ] All dates, ISO weeks, and timestamps conform to `ISO 8601-1:2019` (including explicit timezone).
* [ ] Zero secrets, credentials, production data, or PII appear in this record (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Draft / Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent QA / N/A]` | `[Verified / N/A]` | `[YYYY-MM-DD / N/A]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Pending]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 11. Master Template Review and Approval (`DOC-P0-TPL-002`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-002` `V1.1` under `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-002` `V1.1` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 12. Master Template Change Log (`DOC-P0-TPL-002`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T023` / `P0-T026` (`aedea67`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Initial ISO-aligned `Weekly Review Template` (`DOC-P0-TPL-002`) created for `P0-T023` (`WP-05` / `DEL-P0-006`) and validated via non-sensitive synthetic sample `DOC-P0-SMP-001` under `P0-T026`. | Established approved `DOC-P0-TPL-002` baseline. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.1` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Removed `UTF-8 BOM` (`HasBOM: False`) to remediate `ACT-P0-009` (`QA-CHK-018`, `REQ-P0-016`); synchronized Section 1 `Supersedes`/`Governing Standard`, Section 3 `Source Template` (`V1.1`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived prior `V1.0` byte-for-byte in `03-Documentation-System/Archive/Weekly-Review-Template-v1.0.md`. | Closes `UTF-8 BOM` hygiene defect (`QA-CHK-018`) and metadata/footer drift with zero modification to operational template sections or fields; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
