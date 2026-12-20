# Daily Experiment Log Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-001`). Do **not** overwrite this master file with operational logs. Copy Sections 3–10 into a new dated instance file under `06-Project-Management/Daily-Logs/` when active tracking starts.

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-001` |
| **Title** | Daily Experiment Log Template |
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
| **Repository Path** | `03-Documentation-System/Templates/Daily-Experiment-Log-Template.md` |
| **Supersedes** | `DOC-P0-TPL-001 V1.0` *(Archived at `03-Documentation-System/Archive/Daily-Experiment-Log-Template-v1.0.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Capture daily engineering, lab, detection, incident-response, automation, AI-evaluation, or governance experiments in an append-only, verifiable chronological record.
* **Target Save Location (Filled Instance):** `06-Project-Management/Daily-Logs/` *(Target directory — provisioned when active tracking starts / Post-G0; not yet created in Phase 0).*
* **Canonical Instance Filename:** `DELOG-<YYYY-MM-DD>-<Scope>.md` (ASCII Title-Kebab-Case, e.g., `DELOG-2026-12-01-P1.md`).
* **Authorized Scope Tokens:** Strictly `P0`, `P1`, `P2`, `P3`, `P4`, `P5`, or `FLG` (`Flagship`). Deprecated identifiers (`P7`, `P9`) are **strictly prohibited**.
* **Phase 0 Execution Boundary:** Creating or validating this template in Phase 0 does **not** authorize lab deployment or `P1`–`P5` execution prior to an `Approved` Gate **G0** decision (`P0-T040`) and `WP-10` closure (`P0-T041`–`P0-T042`).
* **Date, Time, and Timezone Standard (`ISO 8601-1:2019`):**
  * Dates: `YYYY-MM-DD`.
  * Timestamps: `YYYY-MM-DDTHH:MM:SS±HH:MM` (e.g., `2026-12-01T19:30:00+03:00`) or UTC `YYYY-MM-DDTHH:MM:SSZ`. Timestamps without an explicit timezone indicator are **non-compliant**.
* **Security & Secret Scanning (`P0-T009` & `ADR-P0-SEC-001`):**
  * Default classification is `Private`. Never record passwords, API keys, tokens, `.env` values, private keys, production data, or PII (`Never Publish`).
  * **Current Control (`ADR-P0-SEC-001`):** Run a **manual** `gitleaks` scan via external `G:\Tools\gitleaks\gitleaks.exe` prior to committing. Automated Git pre-commit hooks are a planned future control and are **not** currently active.
* **Field Markers:** Every `[REQUIRED]` field must be populated factually (never fabricate metrics or claim unexecuted work). Complete `[OPTIONAL]` fields when relevant or mark `N/A`.
* **Immutability Rule:** Filled daily logs remain at `V1.0` once finalized; subsequent factual corrections are appended strictly via Section 9 (Amendment Log) with an ISO 8601-1:2019 timestamp rather than silently rewriting history.

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Record Instance Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Record Document ID** `[REQUIRED]` | `DELOG-<YYYY-MM-DD>-<Scope>` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-001` (`V1.1`) |
| **Version** `[REQUIRED]` | `V1.0` *(Append-only record; amendments logged in Section 9)* |
| **Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[OPTIONAL]` | `[Independent QA Auditor / N/A for routine daily entry]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Related Task / Project / Deliverable** `[REQUIRED]` | `[e.g., P1 / WP-XX / DEL-XX — Authorized tokens: P0, P1–P5, FLG]` |
| **Repository Path** `[REQUIRED]` | `06-Project-Management/Daily-Logs/DELOG-<YYYY-MM-DD>-<Scope>.md` |

---

## 4. Session Environment and Safety Preconditions `[REQUIRED]`

| Parameter | Recorded Value |
|---|---|
| **Experiment Date (`ISO 8601-1:2019`)** `[REQUIRED]` | `YYYY-MM-DD` |
| **Session Window (w/ Explicit Timezone)** `[REQUIRED]` | `YYYY-MM-DDTHH:MM:SS+03:00` to `YYYY-MM-DDTHH:MM:SS+03:00` |
| **Hardware Profile C State (`32GB RAM / 4GB VRAM`)** `[REQUIRED for P1–P5; N/A for P0]` | `[Staggered VM Profile active, RAM/VRAM headroom observed, OpenVAS vs. Nmap fallback status]` |
| **P1 Platform Constraint (`P1-DEC-001` Strategy A)** `[OPTIONAL / P1 Only]` | `[Wazuh local SIEM verified active; Sentinel/KQL deferred — N/A if non-P1]` |
| **P4 Automation Safety Gates** `[REQUIRED for P4; N/A otherwise]` | `[Target allowlist: Pass | Idempotency: Pass | Dry-run captured: Pass | Human approval logged: Pass | Audit log path set: Pass | Safe-stop & Rollback ready: Pass]` |
| **P5 Local AI Safety Gates** `[REQUIRED for P5; N/A otherwise]` | `[Local Ollama 3B–4B only | Local RAG read-only structured advisory output | Zero shell/tool/SIEM write permissions | OWASP LLM Top 10 & NIST AI RMF checked | Zero secrets/PII/production data]` |

---

## 5. Daily Objective `[REQUIRED]`

State concrete, testable objectives established **prior** to executing the session:

| Obj ID | Objective Statement `[REQUIRED]` | Linked Task / Acceptance Criterion `[REQUIRED]` |
|---|---|---|
| `OBJ-01` | `[Primary measurable goal for this session]` | `[Task ID / Acceptance Criterion ref]` |
| `OBJ-02` | `[OPTIONAL: Secondary goal or mark N/A]` | `[Task ID / N/A]` |

---

## 6. Executed Activities `[REQUIRED]`

Record executed actions chronologically with explicit **ISO 8601-1:2019 timestamps including timezone**. Capture concrete sanitized actions, configurations, or test executions rather than vague descriptions.

| Timestamp (`YYYY-MM-DDTHH:MM:SS±HH:MM`) `[REQUIRED]` | Activity / Step Executed `[REQUIRED]` | System / Tool `[OPTIONAL]` | Status (`Completed` / `Partial` / `Blocked` / `Skipped`) `[REQUIRED]` |
|---|---|---|---|
| `YYYY-MM-DDTHH:MM:SS+03:00` | `[Concrete sanitized action performed]` | `[e.g., Wazuh / PowerShell / Git / Ollama]` | `[Status]` |
| `YYYY-MM-DDTHH:MM:SS+03:00` | `[Concrete sanitized action performed]` | `[Tool / Component]` | `[Status]` |

---

## 7. Observed Results and Verifiable Evidence `[REQUIRED]`

### 7.1 Observed Results `[REQUIRED]`
* **Planned vs. Actual Outcome:** `[REQUIRED: Factual statement of what succeeded, partially succeeded, or failed — zero fabricated claims]`
* **Quantitative / Technical Observations:** `[OPTIONAL: e.g., Alert detection latency, test pass/fail count, RAM/VRAM usage, or N/A]`
* **Guided Implementation Gate / Competency Note (`ADR-P0-LEARNING-001`, `ADR-P0-COMP-001`):** `[OPTIONAL: Verified learning milestone or candidate competency evidence — no unsupported level claims]`

### 7.2 Verifiable Evidence `[REQUIRED]`
Every claimed result must link to a concrete, sanitized, reviewable artifact:

| Evidence ID | Artifact Type | Repository Path or Git Commit Hash `[REQUIRED]` | Verification & Sanitization Note `[REQUIRED]` |
|---|---|---|---|
| `EVD-<Scope>-<NNN>` | `[File / Commit / Log / Test Case / Screenshot]` | `[Relative repo path or 7-char commit hash]` | `[Confirmed factual & free of secrets/PII]` |

---

## 8. Issues, Blockers, and Next Steps `[REQUIRED]`

### 8.1 Issues, Blockers, and Deviations `[REQUIRED]`
Document errors, hardware bottlenecks (Profile C), safety-gate halts, or governance gaps encountered. If none occurred, explicitly record `None observed`.

| Issue ID | Issue / Deviation Description `[REQUIRED]` | Severity (`Low` / `Medium` / `High` / `Critical` / `N/A`) | Containment / Mitigation Action `[REQUIRED]` | Linked Risk or ADR (`RSK-*` / `ADR-*`) `[OPTIONAL]` |
|---|---|---|---|---|
| `ISS-01` | `[Describe issue factually or write "None observed"]` | `[Severity / N/A]` | `[Immediate action taken or N/A]` | `[RSK-XX / ADR-XX / None]` |

### 8.2 Next Steps `[REQUIRED]`
List prioritized, actionable follow-up items for the next session:

| Priority (`P0`–`P2`) | Action Item `[REQUIRED]` | Target Date (`YYYY-MM-DD`) `[REQUIRED]` | Dependency / Prerequisite `[OPTIONAL]` |
|---|---|---|---|
| `P1` | `[Immediate next step]` | `YYYY-MM-DD` | `[Dependency or None]` |
| `P2` | `[Follow-up step or N/A]` | `YYYY-MM-DD` | `[Dependency or None]` |

---

## 9. Post-Finalization Amendment Log `[OPTIONAL — Append-Only]`

Use only if a factual clarification or error correction is required after initial finalization (`V1.0` remains immutable):

| Timestamp (`ISO 8601-1:2019 w/ TZ`) | Author | Section Amended | Reason & Correction Summary |
|---|---|---|---|
| `N/A` | `N/A` | `N/A` | `No post-finalization amendments recorded.` |

---

## 10. Instance Security Check and Sign-Off `[REQUIRED]`

* [ ] All `[REQUIRED]` sections (Date, Objective, Activity, Result, Evidence, Issues, Next Steps) are populated accurately with zero invented outcomes.
* [ ] All timestamps comply with `ISO 8601-1:2019` with explicit timezone (`±HH:MM` or `Z`).
* [ ] Zero secrets, credentials, production data, or PII are included (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Draft / Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent QA / N/A]` | `[Verified / N/A]` | `[YYYY-MM-DD / N/A]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Pending]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 11. Master Template Review and Approval (`DOC-P0-TPL-001`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-001` `V1.1` under `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-001` `V1.1` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 12. Master Template Change Log (`DOC-P0-TPL-001`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T023` / `P0-T026` (`aedea67`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Initial ISO-aligned `Daily Experiment Log Template` (`DOC-P0-TPL-001`) created for `P0-T023` (`WP-05` / `DEL-P0-006`) and validated via non-sensitive synthetic sample `DOC-P0-SMP-001` under `P0-T026`. | Established approved `DOC-P0-TPL-001` baseline. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.1` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Removed `UTF-8 BOM` (`HasBOM: False`) to remediate `ACT-P0-009` (`QA-CHK-018`, `REQ-P0-016`); synchronized Section 1 `Supersedes`/`Governing Standard`, Section 3 `Source Template` (`V1.1`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived prior `V1.0` byte-for-byte in `03-Documentation-System/Archive/Daily-Experiment-Log-Template-v1.0.md`. | Closes `UTF-8 BOM` hygiene defect (`QA-CHK-018`) and metadata/footer drift with zero modification to operational template sections or fields; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
