# Risk Register Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-004`). Do **not** record active program risks inside this template file. Copy **Sections 3–8** to instantiate the live register at `04-Risk-and-Decision-Management/Risk-Register.md` under task **`P0-T027`** (`WP-06` / `DEL-P0-007`).

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-004` |
| **Title** | Risk Register Template |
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
| **Repository Path** | `03-Documentation-System/Templates/Risk-Register-Template.md` |
| **Supersedes** | `DOC-P0-TPL-004 V1.1` *(Archived at `03-Documentation-System/Archive/Risk-Register-Template-v1.1.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO 31000:2018` (Risk Management); `ISO 9001:2026` (Cl. 6.1, 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 6.1.2, 7.5, A.5.12/A.5.13); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Identify, score, treat, monitor, and audit technical, hardware (Profile C), security/confidentiality, AI-safety (`P5`), automation-safety (`P4`), schedule, and governance risks across Phases 0–10.
* **Target Save Location (Live Register):** `04-Risk-and-Decision-Management/Risk-Register.md` *(To be instantiated in `P0-T027`; periodic snapshots archived to `04-Risk-and-Decision-Management/Archive/` upon approved baseline upgrades, and periodic review notes saved as `Risk-Review-<YYYY-MM-DD>.md`).*
* **Canonical Risk ID Grammar (`DOC-P0-SYS-001 V1.2`, Section 6.3):** `RSK-<Scope>-<NNN>` (e.g., `RSK-P0-001`, `RSK-P4-002`). Authorized `<Scope>` tokens: `P0`, `P1`, `P2`, `P3`, `P4`, `P5`, `FLG` (`P7` and `P9` are strictly prohibited). IDs are permanent and non-reusable.
* **Downstream `P0-T027` Alignment:** Every risk row must explicitly contain: unique ID, status, context/description, likelihood & impact scores, treatment/mitigation action, early warning indicator (KRI), outcome/residual state, and owner/responsible party.
* **Security & Manual Scanning (`P0-T009`, `ADR-P0-SEC-001`):** Default classification is `Private`. Never document raw credentials, exploit payloads targeting real external systems, production data, or PII. Run a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to committing (automated pre-commit hooks are a planned future control and are **not** currently active).
* **Versioning & Archiving (`P0-T003` Rule 1.5):** Never silently overwrite an `Approved` Risk Register baseline; archive the prior approved snapshot into `04-Risk-and-Decision-Management/Archive/` before promoting the new version.

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Register Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Register Document ID** `[REQUIRED]` | `RSK-REG-<Scope>-001` *(e.g., `RSK-REG-P0-001`)* |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-004` (`V1.2`) |
| **Version** `[REQUIRED]` | `V1.0` |
| **Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[OPTIONAL / REQUIRED at Gate Reviews]` | `[Independent QA Auditor / N/A]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Related Work Package / Task** `[REQUIRED]` | `[e.g., WP-06 / P0-T027 / DEL-P0-007]` |
| **Last Review Timestamp (`ISO 8601-1:2019 w/ TZ`)** `[REQUIRED]` | `YYYY-MM-DDTHH:MM:SS+03:00` |
| **Repository Path** `[REQUIRED]` | `04-Risk-and-Decision-Management/Risk-Register.md` |

---

## 4. Risk Scoring Methodology and Status Definitions (`ISO 31000:2018`) `[REQUIRED]`

### 4.1 Likelihood and Impact Scales (1–5)

| Score | Likelihood (`L`) | Impact (`I`) |
|---|---|---|
| **1** | Rare (less than 10% probability) | Negligible (minor documentation tweak; zero gate impact) |
| **2** | Unlikely (10%–25%) | Minor (localized delay under 2 days; minor rework) |
| **3** | Possible (26%–50%) | Moderate (work-package delay or Profile C fallback required) |
| **4** | Likely (51%–75%) | Major (milestone/deliverable slip or controlled security gap) |
| **5** | Almost Certain (greater than 75%) | Critical (Gate G0 failure, secret/PII leak, or unsafe automation/AI execution) |

### 4.2 Risk Rating Bands (`Score = L x I`)
* **Low (`1–4`):** Monitor routinely during Weekly Reviews.
* **Medium (`5–9`):** Document mitigation action and review at work-package checkpoints.
* **High (`10–15`):** Mandatory active treatment plan, KRI monitoring, and owner tracking before gate transition.
* **Critical (`16–25`):** Immediate containment required; **blocks Gate G0 approval** (`P0-T039`/`P0-T040`) while unresolved.

### 4.3 Valid Risk Entry Statuses
`Open` (identified, treatment pending) | `Mitigating` (active controls underway) | `Monitoring` (controls applied, tracking KRI) | `Accepted` (documented formal exception with owner rationale per `P0-T003` Rule 3.4) | `Closed` (verified mitigated/eliminated with evidence) | `Cancelled` (invalidated/out of scope; ID retired).

---

## 5. Active Risk Register Table `[REQUIRED]`

| Risk ID `[REQUIRED]` | Scope / Category | Status `[REQUIRED]` | Context & Risk Description (Cause -> Event -> Impact) `[REQUIRED]` | Inherent (`L` x `I` = Score / Band) `[REQUIRED]` | Treatment Strategy & Mitigation Action `[REQUIRED]` | Early Warning Indicator (KRI) `[REQUIRED]` | Outcome / Residual Risk (`L` x `I` = Score) & Evidence `[REQUIRED]` | Owner & Target Date `[REQUIRED]` |
|---|---|---|---|---|---|---|---|---|
| `RSK-<Scope>-001` | `[Scope: P0–P5/FLG]` / `[Security / Hardware / Governance / Schedule / AI]` | `[Open / Mitigating / Monitoring / Accepted / Closed / Cancelled]` | `[Because of <context/cause>, <risk event> may occur, resulting in <impact>.]` | `[L] x [I] = [Score] ([Band])` | `[Mitigate / Avoid / Transfer / Accept]: [Concrete actionable control + linked ADR if any]` | `[Observable metric or trigger signaling risk materialization]` | `[Residual LxI, observed outcome, and linked file/commit evidence]` | `Mohammed (Owner)` / `YYYY-MM-DD` |

---

## 6. Detailed Risk Treatment and Escalation Notes `[OPTIONAL / REQUIRED for High & Critical Risks]`

For every `High` (`10–15`) or `Critical` (`16–25`) entry in Section 5, document contingency/rollback details below:

| Risk ID | Contingency / Fallback Plan | Escalation / Gate Impact (`G0` / Project Gate) | Linked ADR or Change ID (`ADR-*` / `CHG-*`) | Last Reviewed (`YYYY-MM-DD`) |
|---|---|---|---|---|
| `RSK-<Scope>-001` | `[Specific fallback, e.g., Nmap fallback for OpenVAS under Profile C, or secret rotation procedure]` | `[Blocks G0: Yes/No]` | `[ADR-P0-* / None]` | `YYYY-MM-DD` |

---

## 7. Instance Security Check and Sign-Off `[REQUIRED]`

* [ ] Every risk entry has a unique permanent `RSK-*` ID, valid status, context/description, `L x I` score, treatment action, indicator (KRI), residual outcome, and assigned owner.
* [ ] All `Critical` risks (`16–25`) are explicitly flagged for Gate **G0** review (`P0-T039`/`P0-T040`).
* [ ] Zero secrets, credentials, production data, or PII appear in this register (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent QA Auditor / N/A]` | `[Verified / N/A]` | `[YYYY-MM-DD / N/A]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Pending]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

## 8. Instance Change Log `[REQUIRED]`

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `YYYY-MM-DD` | `Mohammed (Owner)` | `[Reviewer / N/A]` | Initial Risk Register baseline. | `Mohammed (Owner)` / `[Status]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 9. Master Template Review and Approval (`DOC-P0-TPL-004`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-004` `V1.2` under `CHG-P0-003` (`ACT-P0-004, ACT-P0-005, QA-CHK-013`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-004` `V1.2` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 10. Master Template Change Log (`DOC-P0-TPL-004`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T024` (`WP-05` / `DEL-P0-006`) | Engineering Process Consultant / Independent QA Audit Function | Initial ISO-aligned `Risk Register Template` (`DOC-P0-TPL-004`) submitted for `WP-05` QA and `P0-T026` validation; superseded pre-approval by `V1.1`. | Superseded pre-approval draft. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-11-25`) |
| `V1.1` | `2026-11-25` | `P0-T024` / `P0-T026` (`aedea67`, `dabea04`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Applied `WP-05` QA remediation and promoted to `Approved` following `P0-T026` validation (`aedea67`, `2026-11-25`), followed by `OBS-QA-003..005` UTF-8 alignment (`dabea04`, `2026-11-26`; pre-`dabea04` snapshot preserved read-only at `03-Documentation-System/Archive/Risk-Register-Template-v1.1-pre-dabea04.md` under `ACT-P0-005`; historical Change Log entry reconciled under `CHG-P0-003`). | Established approved `DOC-P0-TPL-004` baseline; non-blocking footer metadata note carried to `ACT-P0-004`. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.2` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-004, ACT-P0-005, QA-CHK-013`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Remediated non-blocking footer metadata note (`ACT-P0-004`, `RSK-REG-P0-001` Sec. 1): synchronized Section 1 `Supersedes`/`Governing Standard`, Section 2 `DOC-P0-SYS-001 V1.2` citation, Section 3 `Source Template` (`V1.2`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived `V1.1` (`5f38f21`) byte-for-byte at `03-Documentation-System/Archive/Risk-Register-Template-v1.1.md` alongside pre-`dabea04` snapshot `Risk-Register-Template-v1.1-pre-dabea04.md`. | Closes `DOC-P0-TPL-004` footer metadata observation (`ACT-P0-004`) and archival lineage (`ACT-P0-005`) with zero modification to operational `ISO 31000:2018` risk schema or `Risk-Register.md`; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
