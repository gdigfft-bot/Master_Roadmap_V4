# Architecture Decision Record (ADR) Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-003`). Do **not** overwrite this master file with decision records. Copy Sections 3–11 into a new detailed ADR file under `04-Risk-and-Decision-Management/ADRs/` and register one summary index row in `00-Governance/Decision-Register.md` per the SSOT rule (`DOC-P0-SYS-001 V1.2`, Section 4.3).

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-003` |
| **Title** | Architecture Decision Record (ADR) Template |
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
| **Repository Path** | `03-Documentation-System/Templates/ADR-Template.md` |
| **Supersedes** | `DOC-P0-TPL-003 V1.1` *(Archived at `03-Documentation-System/Archive/ADR-Template-v1.1.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Document significant architectural, security, tooling, governance, or platform decisions with full context, evaluated alternatives, rationale, consequences, reassessment triggers, and actionable ownership.
* **SSOT Separation Rule (`DOC-P0-SYS-001 V1.2`, Section 4.3):**
  * **Detailed ADR Location:** `04-Risk-and-Decision-Management/ADRs/` *(Target subdirectory — provisioned when the first detailed ADR file is created; not yet populated in Phase 0).*
  * **Master Decision Index:** `00-Governance/Decision-Register.md` *(Frozen at `V1.1` until scheduled review in `P0-T028`).* Every detailed ADR must have one linked summary row in the Master Decision Index; never duplicate the full ADR narrative inside `Decision-Register.md`.
* **Canonical Instance Filename:** `ADR-<Scope>-<NNN>-<Short-Title>.md` (ASCII Title-Kebab-Case, e.g., `ADR-P1-001-Wazuh-Single-Node-Sizing.md`).
* **Authorized Scope Tokens:** Strictly `P0`, `P1`, `P2`, `P3`, `P4`, `P5`, or `FLG` (`Flagship`). Deprecated identifiers (`P7`, `P9`) are **strictly prohibited**.
* **Permanent Non-Reusable IDs (`P0-T003` Rule 1.6):** Once assigned, an `ADR-*` ID is never reused even if `Rejected`, `Superseded`, or `Cancelled`.
* **Date, Time, and Timezone (`ISO 8601-1:2019`):** Use `YYYY-MM-DD` for dates and explicit timezone timestamps (`YYYY-MM-DDTHH:MM:SS±HH:MM (e.g., 2026-11-25T23:32:00+03:00)` or `Z`) for approval/scan timestamps.
* **Security & Manual Scanning (`P0-T009`, `ADR-P0-SEC-001`):** Default classification is `Private`. Exclude secrets, credentials, production data, and PII. Execute a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to commit (automated pre-commit hooks are a planned future control and are **not** currently active).
* **Field Markers:** Complete all `[REQUIRED]` fields factually; populate `[OPTIONAL]` fields when relevant or mark `N/A`.

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. ADR Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **ADR Document ID** `[REQUIRED]` | `ADR-<Scope>-<NNN>` *(or `ADR-<Scope>-<TOPIC>-<NNN>` matching existing `P0` conventions)* |
| **ADR Title** `[REQUIRED]` | `[Concise imperative decision title]` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-003` (`V1.2`) |
| **Version** `[REQUIRED]` | `V1.0` |
| **Document Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Decision Status** `[REQUIRED]` | `[Proposed / Accepted / Temporary / Superseded / Rejected / Cancelled]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[OPTIONAL / REQUIRED for baseline ADRs]` | `[Independent QA Auditor / N/A]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Related Project / WP / Task** `[REQUIRED]` | `[e.g., P0 / WP-06 / P0-T028 or P1–P5 — Authorized tokens only]` |
| **Master Index Reference** `[REQUIRED]` | `00-Governance/Decision-Register.md` — Row `[ADR-ID]` *(Index sync status: Pending / Synced)* |
| **Supersedes / Superseded By** `[OPTIONAL]` | `[Prior ADR ID or None]` / `[Superseding ADR ID or None]` |
| **Repository Path** `[REQUIRED]` | `04-Risk-and-Decision-Management/ADRs/ADR-<Scope>-<NNN>-<Short-Title>.md` |

---

## 4. Context and Problem Statement `[REQUIRED]`

* **Background & Trigger:** `[REQUIRED: Explain the architectural, operational, hardware (Profile C: 32GB RAM / 4GB VRAM), security, or governance force requiring a decision]`
* **Constraints & Boundaries:** `[REQUIRED: Cite binding constraints — e.g., Phase 0 boundary, P1-DEC-001 Wazuh Strategy A, P4 automation safety gates, P5 local Ollama 3B–4B read-only RAG, or zero-secret policy]`
* **Decision Drivers:**
  1. `[Driver 1 — e.g., Reproducibility within 32GB RAM / 4GB VRAM]`
  2. `[Driver 2 — e.g., Auditability and ISO 9001:2026 / 27001:2022/Amd 1:2024 compliance]`

---

## 5. Options Considered `[REQUIRED]`

Document at least two realistic alternatives evaluated prior to selecting the decision:

| Option ID | Option Description `[REQUIRED]` | Key Advantages | Key Trade-offs / Risks | Verdict (`Selected` / `Rejected` / `Deferred`) |
|---|---|---|---|---|
| `OPT-A` | `[Describe Option A]` | `[Pros]` | `[Cons / resource or security impact]` | `[Verdict]` |
| `OPT-B` | `[Describe Option B]` | `[Pros]` | `[Cons / resource or security impact]` | `[Verdict]` |
| `OPT-C` | `[OPTIONAL: Describe Option C or remove row]` | `[Pros]` | `[Cons]` | `[Verdict]` |

---

## 6. Decision and Rationale `[REQUIRED]`

* **Selected Decision:** `[REQUIRED: Clear, unambiguous statement of the chosen option and exact scope of enforcement]`
* **Rationale:** `[REQUIRED: Concrete engineering and governance justification explaining why the selected option best satisfies Section 4 drivers over rejected alternatives]`

---

## 7. Expected Outcome and Consequences `[REQUIRED]`

* **Positive Outcomes:** `[REQUIRED: Expected measurable benefits in security, reliability, governance, or resource efficiency]`
* **Negative Consequences / Limitations:** `[REQUIRED: Accepted trade-offs, deferred capabilities, or operational overhead]`
* **Affected Documents, Projects, and Risks:** `[REQUIRED: List impacted charters, registers, tasks, or linked Risk IDs (RSK-*)]`

---

## 8. Reassessment Conditions and Sunset Criteria `[REQUIRED for Temporary Decisions; OPTIONAL otherwise]`

*(Mandatory whenever Decision Status is `Temporary`, e.g., `ADR-P0-BACKUP-001` or `ADR-P0-SEC-001`)*

| Trigger Type | Condition / Threshold `[REQUIRED if Temporary]` | Scheduled Review Milestone / Task | Action Required Upon Trigger |
|---|---|---|---|
| **Milestone / Time Trigger** | `[e.g., Before adding lab VM images / During P0-T028]` | `[Task / Gate ID]` | `[Re-evaluate and issue updated ADR or close condition]` |
| **Capacity / Security Trigger** | `[e.g., Exceeding Profile C RAM/VRAM or detecting control gap]` | `[Event-driven]` | `[Escalate to Risk Register and draft superseding ADR]` |

---

## 9. Implementation Actions and Ownership `[REQUIRED]`

| Action ID | Required Action `[REQUIRED]` | Owner `[REQUIRED]` | Target Date (`YYYY-MM-DD`) | Verification Evidence / Status |
|---|---|---|---|---|
| `ACT-01` | `[Concrete implementation or documentation update step]` | `Mohammed (Owner)` | `YYYY-MM-DD` | `[Commit / File Path / Pending]` |
| `ACT-02` | `Synchronize summary row in 00-Governance/Decision-Register.md` | `Mohammed (Owner)` | `YYYY-MM-DD` | `[Synced / Deferred to P0-T028]` |

---

## 10. Instance Security Check and Sign-Off `[REQUIRED]`

* [ ] Permanent unique `ADR-*` ID assigned and verified non-conflicting with `00-Governance/Decision-Register.md`.
* [ ] All `[REQUIRED]` sections (ID, Status, Context, Options, Decision, Outcome, Owner/Actions) completed factually.
* [ ] Zero secrets, credentials, production data, or PII appear in this record (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM (e.g., 2026-11-25T23:32:00+03:00)]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent QA Auditor / N/A]` | `[Verified / N/A]` | `[YYYY-MM-DD / N/A]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Rejected / Cancelled]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

## 11. Instance Change Log `[REQUIRED]`

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `YYYY-MM-DD` | `Mohammed (Owner)` | `[Reviewer / N/A]` | Initial ADR creation. | `Mohammed (Owner)` / `[Status]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 12. Master Template Review and Approval (`DOC-P0-TPL-003`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-003` `V1.2` under `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-003` `V1.2` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 13. Master Template Change Log (`DOC-P0-TPL-003`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T024` (`WP-05` / `DEL-P0-006`) | Engineering Process Consultant / Independent QA Audit Function | Initial ISO-aligned `ADR Template` (`DOC-P0-TPL-003`) submitted for `WP-05` QA and `P0-T026` validation; superseded pre-approval by `V1.1`. | Superseded pre-approval draft. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-11-25`) |
| `V1.1` | `2026-11-25` | `P0-T024` / `P0-T026` (`aedea67`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Applied `WP-05` QA remediation and promoted to `Approved` following `P0-T026` synthetic validation (`DOC-P0-SMP-001`; historical Change Log entry reconciled under `CHG-P0-003`). | Established approved `DOC-P0-TPL-003` baseline. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.2` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Removed `UTF-8 BOM` (`HasBOM: False`) to remediate `ACT-P0-009` (`QA-CHK-018`, `REQ-P0-016`); synchronized Section 1 `Supersedes`/`Governing Standard`, Section 1–2 `DOC-P0-SYS-001 V1.2` citations, Section 3 `Source Template` (`V1.2`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived prior `V1.1` byte-for-byte in `03-Documentation-System/Archive/ADR-Template-v1.1.md`. | Closes `UTF-8 BOM` hygiene defect (`QA-CHK-018`) and metadata/footer drift with zero modification to operational ADR schema or fields; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
