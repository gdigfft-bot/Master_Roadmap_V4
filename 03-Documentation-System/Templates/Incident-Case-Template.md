# Incident Case Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-006`). Do **not** record actual or simulated case data inside this master file. Copy **Sections 3–12** into a new case file inside the authorized Post-G0 project incidents workspace (`P3` / `Flagship`) after Gate **G0** approval and `WP-10` closure.

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-006` |
| **Title** | Incident Case Template |
| **Version** | `V1.2` |
| **Status** | `Approved` *(Validated via `DOC-P0-SMP-001` under `P0-T026`; reconciled under `CHG-P0-003`)* |
| **Classification** | `Private` (Default per `P0-T009` — Raw case evidence must remain private) |
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) |
| **Reviewer** | Independent QA Audit Function |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-05` / `P0-T025` |
| **Deliverable** | `DEL-P0-006` — Documentation system and templates |
| **Dependency** | `P0-T022` (`Done` — `9ae4a08`, `ead0685`) |
| **Submission Date** | `2026-12-10` |
| **Effective Date** | `2026-12-10` |
| **Repository Path** | `03-Documentation-System/Templates/Incident-Case-Template.md` |
| **Supersedes** | `DOC-P0-TPL-006 V1.1` *(Archived at `03-Documentation-System/Archive/Incident-Case-Template-v1.1.md`)* |
| **Governing Standard** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`); `02-Project-Charters/P3/P3-Incident-Response-DFIR-Charter.md` (`PC-P3-001`, `V1.2`, `Approved`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.24–A.5.28); `ISO/IEC 27035` & `ISO/IEC 27037` *(educational/lab methodology concepts only — not a claim of legal forensic admissibility)*; `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Document one bounded, authorized simulated incident from alert/hypothesis intake through evidence preservation, `SHA-256` hashing, chain of custody, artifact analysis, normalized cross-source timeline, IOC extraction, fact-vs-inference reporting, lessons learned, `P1`/`P2` feedback, candidate competency evidence, and identified gaps (`P3-DEL-02` through `P3-DEL-06` and `Backlog_v1.3.md` `P0-T025`).
* **Target Save Location (Filled Instance — Post-G0 Only):** `<Project-Root>/P<X>/Incidents/` *(Logical Post-G0 workspace for `P3` or `FLG` — not provisioned in Phase 0; **strictly prohibited** to conduct lab incident simulations before an `Approved` Gate `G0` decision in `P0-T040` and `WP-10` closure).*
* **Canonical Instance Filename:** `INC-<Scope>-<YYYYMMDD>-<NNN>.md` (e.g., `INC-P3-20261215-001.md`). Authorized `<Scope>` tokens: `P3`, `FLG` (`P7` and `P9` are strictly prohibited).
* **Mandatory Non-Production & Safety Boundary (`PC-P3-001`):**
  * Use **authorized lab or synthetic activity only** — never introduce real malware, perform destructive live response, or represent exercises as live organizational breach response or legally admissible forensic evidence.
  * **Evidence Zones Rule:** Strictly separate (1) Preserved Originals (read-only, no in-place analysis), (2) Analysis Working Copies, (3) Case Record, and (4) Sanitized Output.
  * **Guided Implementation Gate:** Never close a case or advance to the next investigation stage while provenance is unclear, a `SHA-256` mismatch is unexplained, or a material conclusion lacks artifact traceability.
* **Date, Time, and Timezone (`ISO 8601-1:2019`):** All collection times, access history entries, and timeline events **must** use `YYYY-MM-DDTHH:MM:SS±HH:MM` or UTC `YYYY-MM-DDTHH:MM:SSZ` with explicit timezone and clock-skew assumptions documented.
* **Security & Manual Scanning (`P0-T009`, `ADR-P0-SEC-001`):** Default classification is `Private`. Never commit raw credentials, real personal/employer data, unredacted sensitive artifacts, or PII. Run a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to committing (automated pre-commit hooks are a planned future control and are **not** active). Any `P5` RAG reuse requires separate privacy and human-review approval on sanitized excerpts only (`read-only local RAG`).

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Incident Case Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Case Document ID** `[REQUIRED]` | `INC-<Scope>-<YYYYMMDD>-<NNN>` |
| **Case Title** `[REQUIRED]` | `[Bounded simulated incident scenario title]` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-006` (`V1.2`) |
| **Version** `[REQUIRED]` | `V1.0` *(Immutable case record; post-closure updates require versioned amendment)* |
| **Document Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Investigation Case State** `[REQUIRED]` | `[Open / Preserving / Analyzing / Reporting / Pending Human Review / Closed]` |
| **Classification** `[REQUIRED]` | `Private` *(Mandatory default per `P0-T009` & `PC-P3-001`)* |
| **Author (Lead Analyst)** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[REQUIRED prior to closure]` | `[Independent QA / Human Review Verification]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective / Closure Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Related Project / Charter / P1–P2 Alert Refs** `[REQUIRED]` | `[e.g., P3 / PC-P3-001 / Wazuh Alert ID / P2 Rule ID]` |
| **Environment & Profile C Note (`P3-RSK-08`)** `[REQUIRED]` | `[Authorized Lab / Synthetic ONLY | Host 32GB RAM / 4GB VRAM | Staggered VM Profile used | Disk headroom verified before acquisition]` |
| **Repository Path** `[REQUIRED]` | `<Project-Root>/P<X>/Incidents/INC-<Scope>-<YYYYMMDD>-<NNN>.md` |

---

## 4. Case Intake, Scope, Hypothesis, and Triage Decisions `[REQUIRED]`

* **Triggering Alert / Incident Hypothesis:** `[REQUIRED: Cite originating P1 Wazuh alert ID, P2 detection rule ID, or authorized simulation trigger]`
* **Authorized Scope & Affected Lab Assets:** `[REQUIRED: Bounded lab hostnames/VMs, synthetic accounts, and time window strictly inside approved scenario]`
* **Explicit Assumptions:** `[REQUIRED: Document baseline lab state, telemetry availability, and scope assumptions]`
* **Known Unknowns at Intake:** `[REQUIRED: Explicitly list missing telemetry, uncollected sources, or visibility limits rather than guessing]`
* **Initial Triage & Containment Decision Log (Non-Destructive Simulation / Recommendation Only):**

| Decision ID | Timestamp (`ISO 8601-1:2019 w/ TZ`) | Triage / Scoping Decision `[REQUIRED]` | Rationale & Evidence Basis | Owner |
|---|---|---|---|---|
| `TRG-01` | `YYYY-MM-DDTHH:MM:SS+03:00` | `[e.g., Freeze VM state / isolate synthetic account / define artifact plan]` | `[Rationale linked to alert or hypothesis]` | `Mohammed (Owner)` |

---

## 5. Evidence Manifest, SHA-256 Integrity, and Chain of Custody `[REQUIRED]`

> **Evidence Zone Separation (`PC-P3-001` Section 7.2):** Confirm preserved originals are stored read-only and all analysis is conducted strictly on verified working copies (`Preserved Zone` vs. `Analysis Workspace`). A matching `SHA-256` hash verifies integrity since collection — it does **not** alone prove completeness, attribution, or absence of collection bias.

### 5.1 Evidence Manifest (`P3-DEL-03`) `[REQUIRED]`

| Artifact ID `[REQUIRED]` | Source Asset / Telemetry Type | Collection Timestamp (`ISO 8601-1:2019 w/ TZ`) `[REQUIRED]` | Collection Method & Tool/Version `[REQUIRED]` | Collector | Preserved Read-Only Storage Path `[REQUIRED]` | Working Copy Path | `SHA-256` Hash & Verification Result `[REQUIRED]` |
|---|---|---|---|---|---|---|---|
| `ART-001` | `[e.g., Windows Security EVTX / Sysmon / Wazuh JSON / PCAP]` | `YYYY-MM-DDTHH:MM:SS+03:00` | `[Exact command/tool & version]` | `Mohammed (Owner)` | `[Private read-only preserved path]` | `[Analysis working copy path]` | `[64-char SHA-256 or N/A if non-file]` — `[Match / Mismatch]` |

### 5.2 Chain of Custody and Access History `[REQUIRED]`

| Entry # | Timestamp (`ISO 8601-1:2019 w/ TZ`) | Artifact ID | Action (`Acquired` / `Hashed` / `Copied for Analysis` / `Verified` / `Archived`) | Actor | Hash Recheck (`Match` / `N/A`) | Provenance Notes / Discrepancies |
|---|---|---|---|---|---|---|
| `1` | `YYYY-MM-DDTHH:MM:SS+03:00` | `ART-001` | `Acquired` | `Mohammed (Owner)` | `Match` | `[Note any gaps or clock-sync observations]` |

---

## 6. Normalized Cross-Source Incident Timeline `[REQUIRED]`

* **Time Normalization Basis (`ISO 8601-1:2019`):** `[REQUIRED: Specify reference timezone, e.g., UTC (Z) or +03:00, and document observed clock skew across Windows/Linux/Wazuh sources]`
* **Timeline Conflicts or Visibility Gaps:** `[REQUIRED: Explicitly note missing log windows or timestamp conflicts]`

| Seq # | Normalized Timestamp (`YYYY-MM-DDTHH:MM:SSZ` or `±HH:MM`) `[REQUIRED]` | Source Timezone / Skew Note | Source Artifact ID (`ART-*`) `[REQUIRED]` | Event Type / Category | Factual Event Description `[REQUIRED]` | Confidence (`High` / `Medium` / `Low`) | Fact or Inference (`Fact` / `Inference`) `[REQUIRED]` |
|---|---|---|---|---|---|---|---|
| `1` | `YYYY-MM-DDTHH:MM:SSZ` | `[e.g., Host UTC+03:00, 0s skew]` | `ART-001` | `[Logon / Process / Persistence / Network / Alert]` | `[Objective event description citing exact Event ID / PID / field]` | `High` | `Fact` |

---

## 7. Artifact Analysis and IOC Register `[REQUIRED]`

### 7.1 Technical Artifact Analysis (`P3-DEL-04`) `[REQUIRED]`
* **Tools and Exact Versions Used (for Repeatability):** `[REQUIRED: e.g., PowerShell 5.1/7.x, Get-FileHash, Sysinternals <tool vX.Y>, Wazuh Dashboard vX.Y]`
* **Windows Event Log / Sysmon / Process / File / Network Findings:** `[REQUIRED: Cite specific ART-* IDs, Event IDs, parent-child process trees, file paths, or sanitized network flows]`
* **Repeatability Steps:** `[REQUIRED: Exact sanitized queries or commands allowing another analyst to reproduce findings from working copies]`

### 7.2 Indicators of Compromise (IOC) Register (`P3-DEL-05`) `[REQUIRED]`

| IOC ID | IOC Type (`Hash` / `IP` / `Domain` / `Filename` / `Registry` / `Command` / `Account`) | Sanitized Indicator Value `[REQUIRED]` | Source Artifact (`ART-*`) | Classification (`Observed` / `Derived` / `Hypothesis`) `[REQUIRED]` | Confidence (`High` / `Medium` / `Low`) | Context & Safe-Handling Limitations `[REQUIRED]` |
|---|---|---|---|---|---|---|
| `IOC-01` | `[Type]` | `[Synthetic/Lab sanitized value only]` | `ART-001` | `[Observed / Derived / Hypothesis]` | `[Level]` | `[Context; note lab-only scope — never block externally]` |

---

## 8. Analytical Conclusions: Facts vs. Inferences, Impact, and Limitations `[REQUIRED]`

To satisfy `PC-P3-001` Acceptance Criterion #7, strictly separate objective evidence from analyst interpretation:

* **Executive Summary:** `[REQUIRED: Concise summary of the bounded simulated incident and investigation outcome]`
* **Verified Observed Facts (Directly Supported by `ART-*`):**
  1. `[Fact 1 — citing ART-001 / Timeline Seq #1]`
* **Analyst Inferences & Root-Cause Hypothesis (Explicitly Labeled):**
  1. `[Inference 1 — stating supporting facts, confidence level, and alternative explanations]`
* **Remaining Unknowns:** `[REQUIRED: What could not be proven from available telemetry]`
* **Assessed Simulated Impact:** `[REQUIRED: Bounded impact on lab systems/accounts]`
* **Mandatory Scope & Legal Limitations Disclaimer:** `[REQUIRED: Explicitly state this is a bounded training/engineering lab simulation; findings do NOT claim full enterprise scoping, adversary attribution, absence of other compromise, production readiness, or legal forensic admissibility]`
* **Containment, Eradication, and Recovery Recommendations (Bounded / Non-Destructive):** `[REQUIRED: Document recommended actions clearly separated from executed actions]`

---

## 9. Lessons Learned and Feedback to P1 / P2 `[REQUIRED]`

| Feedback ID | Target Consumer (`P1` / `P2` / `P3` / `P4` / `P5` / `FLG`) | Lesson Learned / Finding `[REQUIRED]` | Actionable Improvement Recommendation `[REQUIRED]` | Linked Artifact / Rule / Playbook |
|---|---|---|---|---|
| `FBK-01` | `P1` / `P2` | `[e.g., Sysmon Event ID gap or alert threshold tuning needed]` | `[Specific telemetry, rule, or playbook enhancement]` | `[Rule / Telemetry Ref]` |

---

## 10. Candidate Competency Evidence and Identified Gaps `[REQUIRED]`

*(Per `ADR-P0-COMP-001`: Completing a case does not automatically upgrade competency levels; verified levels are assigned only after independent evidence review and reflected in `00-Governance/Competency-Matrix.md`.)*

| Competency Domain (`COMP-*`) | Demonstrated Evidence from This Case (`ART-*` / Timeline / Report) `[REQUIRED]` | Identified Technical or Process Gap `[REQUIRED]` | Planned Gap-Closure Action `[REQUIRED]` |
|---|---|---|---|
| `[e.g., COMP-XX — Incident Response & DFIR]` | `[Specific artifact, hash manifest, timeline, and report section]` | `[e.g., Clock-skew correlation automation or memory triage gap]` | `[Targeted lab exercise or P3 Post-Project Learning Review action]` |

---

## 11. Instance Security, Guided Implementation Gate, and Sign-Off `[REQUIRED]`

* [ ] All `[REQUIRED]` sections (Case Documentation, Evidence/Hashes/CoC, Timeline, Analysis/IOCs, Facts vs. Inferences, Lessons/Feedback, Competencies, and Gaps) are complete.
* [ ] **Guided Implementation Gate (`PC-P3-001`):** Provenance is clear, zero unexplained `SHA-256` hash mismatches exist, and every material conclusion cites an artifact or explicit assumption.
* [ ] Zero real malware, real organizational data, credentials, or PII appear in this record (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author (Analyst)** | `Mohammed (Owner)` | `[Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer (Human QA)** | `[Independent QA / Human Review]` | `[Verified / Pending]` | `[YYYY-MM-DD / Pending]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Closed / Rejected]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

## 12. Instance Change Log `[REQUIRED]`

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `YYYY-MM-DD` | `Mohammed (Owner)` | `[Reviewer]` | Initial Incident Case record. | `Mohammed (Owner)` / `[Status]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 13. Master Template Review and Approval (`DOC-P0-TPL-006`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `DOC-P0-TPL-006` `V1.2` under `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`): UTF-8 hygiene / metadata and footer reconciliation preserving 100% of operational template structure | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-TPL-006` `V1.2` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 14. Master Template Change Log (`DOC-P0-TPL-006`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T025` (`WP-05` / `DEL-P0-006`) | Engineering Process Consultant / Independent QA Audit Function | Initial ISO-aligned `Incident Case Template` (`DOC-P0-TPL-006`) submitted for `WP-05` QA and `P0-T026` validation; superseded pre-approval by `V1.1`. | Superseded pre-approval draft. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-11-25`) |
| `V1.1` | `2026-11-25` | `P0-T025` / `P0-T026` (`aedea67`, `169045d`, `DOC-P0-SMP-001`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Applied `WP-05` QA remediation and header alignment (`169045d`) and promoted to `Approved` following `P0-T026` synthetic validation (`DOC-P0-SMP-001`; historical Change Log entry reconciled under `CHG-P0-003`). | Established approved `DOC-P0-TPL-006` baseline. | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.2` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-009, QA-CHK-018`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Removed `UTF-8 BOM` (`HasBOM: False`) to remediate `ACT-P0-009` (`QA-CHK-018`, `REQ-P0-016`); synchronized Section 1 `Supersedes`/`Governing Standard`, Section 3 `Source Template` (`V1.2`), and Master Template Review/Approval & Change Log footer (`GOV-P0-PRC-001` Sec. 6.4) eliminating stale `Pending Approval` / `Pending P0-T026 Validation` placeholders; archived prior `V1.1` byte-for-byte in `03-Documentation-System/Archive/Incident-Case-Template-v1.1.md`. | Closes `UTF-8 BOM` hygiene defect (`QA-CHK-018`) and metadata/footer drift with zero modification to operational DFIR/incident-case sections or fields; Gate `G0` remains closed. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
