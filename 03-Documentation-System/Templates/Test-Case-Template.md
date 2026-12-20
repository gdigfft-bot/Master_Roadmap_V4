# Test Case Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-005`). Do **not** overwrite this master file with test executions. Copy **Sections 3–9** into a new test case file under `05-Evidence-and-Quality/Test-Cases/` (for Phase 0 governance/template verification) or `<Project-Root>/P<X>/Testing/` (Post-G0 only).

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-005` |
| **Title** | Test Case Template |
| **Version** | `V1.2` |
| **Status** | `Approved` *(Validated via `DOC-P0-SMP-001` under `P0-T026`; reconciled under `CHG-P0-003`)* |
| **Classification** | `Private` (Default per `P0-T009`) |
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) |
| **Reviewer** | Independent QA Audit Function |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-05` / `P0-T024` |
| **Deliverable** | `DEL-P0-006` — Documentation system and templates |
| **Dependency** | `P0-T022` (`Done` — `9ae4a08`, `ead0685`) |
| **Submission Date** | `2026-12-10` |
| **Effective Date** | `2026-12-10` |
| **Repository Path** | `03-Documentation-System/Templates/Test-Case-Template.md` |
| **Supersedes** | `DOC-P0-TPL-005 V1.1` *(Archived at `03-Documentation-System/Archive/Test-Case-Template-v1.1.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO/IEC/IEEE 29119-3` (Test Documentation Concepts); `ISO/IEC/IEEE 15289:2019`; `ISO 9001:2026` (Cl. 7.5, 8.6); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37); `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Specify, execute, and verify repeatable functional, detection (`P2`), incident-response (`P3`), automation-safety (`P4`), AI-evaluation (`P5`), or governance (`P0`) test cases with objective Pass/Fail evidence.
* **Target Save Locations (Filled Instance):**
  * **Phase 0 Governance / Verification Tests:** `05-Evidence-and-Quality/Test-Cases/` *(Target subdirectory — provisioned when the first Phase 0 test case is created; not yet populated).*
  * **Post-G0 Project Tests (`P1`–`P5`, `FLG`):** `<Project-Root>/P<X>/Testing/` *(Logical Post-G0 workspace — **strictly prohibited** to create or run technical project tests before an `Approved` Gate `G0` decision in `P0-T040` and `WP-10` closure).*
* **Canonical Instance Filename:** `TC-<Scope>-<NNN>-<Short-Title>.md` (ASCII Title-Kebab-Case, e.g., `TC-P2-001-Wazuh-Brute-Force-Rule.md`).
* **Authorized Scope Tokens:** Strictly `P0`, `P1`, `P2`, `P3`, `P4`, `P5`, or `FLG`. Deprecated identifiers (`P7`, `P9`) are **strictly prohibited**.
* **No Unexecuted Claims (`Backlog_v1.3.md` `P0-T038` Rule):** Never mark a test `Pass` unless every step was actually executed and linked to verifiable, sanitized evidence. Unrun tests must remain `Not Executed`.
* **Security & Manual Scanning (`P0-T009`, `ADR-P0-SEC-001`):** Default classification is `Private`. Exclude secrets, credentials, real customer/production data, and PII. Execute a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to commit (automated pre-commit hooks are a planned future control and are **not** currently active).

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Test Case Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Test Case ID** `[REQUIRED]` | `TC-<Scope>-<NNN>` |
| **Test Case Title** `[REQUIRED]` | `[Concise test scenario title]` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-005` (`V1.2`) |
| **Version** `[REQUIRED]` | `V1.0` |
| **Document Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Execution Verdict Status** `[REQUIRED]` | `[Not Executed / Pass / Fail / Blocked / Waived (Documented Exception)]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[OPTIONAL / REQUIRED for Gate Evidence]` | `[Independent QA Auditor / N/A]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Execution Timestamp (`ISO 8601-1:2019 w/ TZ`)** `[REQUIRED upon execution]` | `[YYYY-MM-DDTHH:MM:SS+03:00 or Not Executed]` |
| **Related Requirement / Charter / Task ID** `[REQUIRED]` | `[e.g., P0-T026 / P2-REQ-001 / P4-SAFE-001]` |
| **Repository Path** `[REQUIRED]` | `[05-Evidence-and-Quality/Test-Cases/TC-... or Post-G0 project testing path]` |

---

## 4. Test Context, Scope, and Preconditions `[REQUIRED]`

* **Test Context & Objective:** `[REQUIRED: What requirement, control, detection rule, automation guardrail, or AI behavior is being verified and why]`
* **Test Category:** `[Functional / Security / Detection (P2) / DFIR (P3) / Automation Safety (P4) / AI Evaluation (P5) / Governance (P0)]`
* **Preconditions & Environment Setup:**
  1. `[Precondition 1 — e.g., Target repository baseline or clean VM snapshot state]`
  2. `[Hardware Profile C (32GB RAM / 4GB VRAM) — Staggered VM profile active; Nmap fallback if OpenVAS exceeds capacity; N/A for P0]`
  3. `[P1 Platform Check (P1-DEC-001 Strategy A) — Wazuh local SIEM active; Sentinel/KQL out of scope; N/A if non-P1]`
* **Mandatory Safety Preconditions (`P4` & `P5` Only — Mark `N/A` otherwise):**
  * **P4 Safety Gate:** `[Target allowlist locked | Idempotency check enabled | Dry-run mode tested first | Explicit human approval logged | Structured audit logging active | Safe-stop & rollback verified]`
  * **P5 AI Safety Gate:** `[Local Ollama 3B–4B model only | Local read-only RAG vector store | Zero shell/tool/SIEM write permissions | 5-Category Eval Dataset (synthetic/sanitized) | OWASP LLM Top 10 & NIST AI RMF controls active | Zero secrets/PII]`

---

## 5. Test Execution Steps and Step-Level Results `[REQUIRED]`

| Step # | Timestamp (`ISO 8601-1:2019 w/ TZ`) | Action / Input (Sanitized) `[REQUIRED]` | Expected Result `[REQUIRED]` | Actual Observed Result `[REQUIRED upon run]` | Step Verdict (`Pass` / `Fail` / `Blocked` / `Not Run`) |
|---|---|---|---|---|---|
| `1` | `YYYY-MM-DDTHH:MM:SS+03:00` | `[Concrete reproducible step or command]` | `[Objective pass condition]` | `[Factual observed output or Not Run]` | `[Verdict]` |
| `2` | `YYYY-MM-DDTHH:MM:SS+03:00` | `[Concrete reproducible step or command]` | `[Objective pass condition]` | `[Factual observed output or Not Run]` | `[Verdict]` |
| `3` | `YYYY-MM-DDTHH:MM:SS+03:00` | `[Cleanup / Rollback / State verification step]` | `[Clean state confirmed]` | `[Factual observed output or Not Run]` | `[Verdict]` |

---

## 6. Overall Test Outcome and Verifiable Evidence `[REQUIRED]`

* **Final Verdict:** `[Not Executed / Pass / Fail / Blocked]`
* **Outcome Summary:** `[REQUIRED: Concise factual interpretation of results against acceptance criteria — never invent unexecuted passes]`
* **Linked Verifiable Evidence:**

| Evidence ID | Artifact Type | Repository Path or Commit Hash `[REQUIRED]` | Sanitization & Integrity Check |
|---|---|---|---|
| `EVD-<Scope>-<NNN>` | `[Log / JSON Output / Screenshot / Commit / Report]` | `[Relative repo path or commit hash]` | `[Verified sanitized; zero secrets/PII]` |

---

## 7. Defects, Corrective Actions, and Ownership `[REQUIRED]`

If the test passed cleanly with zero issues, explicitly write `None — No corrective actions required`.

| Action / Defect ID | Observed Failure or Deviation `[REQUIRED]` | Severity (`Low` / `Medium` / `High` / `Critical` / `N/A`) | Corrective Action & Re-Test Requirement `[REQUIRED]` | Owner & Target Date `[REQUIRED]` | Linked Risk (`RSK-*`) |
|---|---|---|---|---|---|
| `DEF-01` | `[Describe defect or write "None"]` | `[Severity / N/A]` | `[Required fix and mandatory re-test scope]` | `Mohammed (Owner)` / `YYYY-MM-DD` | `[RSK-XX / None]` |

---

## 8. Instance Security Check and Sign-Off `[REQUIRED]`

* [ ] All `[REQUIRED]` fields (ID, Status, Context, Steps, Expected/Actual Outcome, Evidence, Owner/Actions) are factually completed.
* [ ] No unperformed test is claimed as executed or passed (`P0-T038` rule).
* [ ] Zero secrets, credentials, production data, or PII appear in commands, inputs, outputs, or attached evidence (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent QA Auditor / N/A]` | `[Verified / N/A]` | `[YYYY-MM-DD / N/A]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Pending]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

## 9. Instance Change Log `[REQUIRED]`

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `YYYY-MM-DD` | `Mohammed (Owner)` | `[Reviewer / N/A]` | Initial Test Case specification / execution record. | `Mohammed (Owner)` / `[Status]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 10. Master Template Review and Approval (`DOC-P0-TPL-005`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-005` `V1.2` under `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-005` `V1.2` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 11. Master Template Change Log (`DOC-P0-TPL-005`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T024` (`WP-05` / `DEL-P0-006`) | Engineering Process Consultant / Independent QA Audit Function | Initial ISO-aligned `Test Case Template` (`DOC-P0-TPL-005`) submitted for `WP-05` QA and `P0-T026` validation; superseded pre-approval by `V1.1`. | Superseded pre-approval draft. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-11-25`) |
| `V1.1` | `2026-11-25` | `P0-T024` / `P0-T026` (`aedea67`, `169045d`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Applied `WP-05` QA remediation and header alignment (`169045d`) and promoted to `Approved` following `P0-T026` synthetic validation (`DOC-P0-SMP-001`; historical Change Log entry reconciled under `CHG-P0-003`). | Established approved `DOC-P0-TPL-005` baseline. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.2` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Removed `UTF-8 BOM` (`HasBOM: False`) to remediate `ACT-P0-009` (`QA-CHK-018`, `REQ-P0-016`); synchronized Section 1 `Supersedes`/`Governing Standard`, Section 3 `Source Template` (`V1.2`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived prior `V1.1` byte-for-byte in `03-Documentation-System/Archive/Test-Case-Template-v1.1.md`. | Closes `UTF-8 BOM` hygiene defect (`QA-CHK-018`) and metadata/footer drift with zero modification to operational test-case sections or fields; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
