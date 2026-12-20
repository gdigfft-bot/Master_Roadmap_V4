# Post-Project Learning Review Template

## 1. Master Template Control Metadata

> **Template Governance Notice:** This table controls the master template file itself (`DOC-P0-TPL-007`). Do **not** overwrite this master file with completed project reviews. Upon completing each official project (`P1`–`P5`, Post-G0) or major assessable lab, copy Sections 3–6 into the canonical project review path `02-Project-Charters/P<X>/Post-Project-Learning-Review.md` (preserving all **10 verbatim mandatory headings** required by `ADR-P0-LEARNING-001`).

| Field | Value |
|---|---|
| **Template Document ID** | `DOC-P0-TPL-007` |
| **Title** | Post-Project Learning Review Template |
| **Version** | V1.1 |
| **Status** | Approved *(Validated via DOC-P0-SMP-001 under P0-T026)* |
| **Classification** | `Private` (Default per `P0-T009`) |
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) |
| **Reviewer** | Independent QA Audit Function |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-05` / `P0-T025` |
| **Deliverable** | `DEL-P0-006` — Documentation system and templates |
| **Dependency** | `P0-T022` (`Done` — `9ae4a08`, `ead0685`) |
| **Submission Date** | `2026-11-25` |
| **Effective Date** | 2026-11-25 |
| **Repository Path** | `03-Documentation-System/Templates/Post-Project-Learning-Review-Template.md` |
| **Governing References** | `DOC-P0-SYS-001` (`V1.1`, `Approved`); `00-Governance/Decision-Register.md` (`ADR-P0-LEARNING-001`, `ADR-P0-COMP-001`); Approved Charters `P1`–`P5` (`DEL-P0-005`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.2 Competence, 7.5 Documented Information, 10.3 Continual Improvement); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.2, 7.5, A.5.12/A.5.13); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Template Usage Instructions

* **Purpose:** Satisfy the mandatory post-project learning, technical reflection, evidence-backed competency verification, and interview-readiness gate required for every official project (`P1`–`P5`) and major assessable lab (`ADR-P0-LEARNING-001` and `ADR-P0-COMP-001`).
* **Authoritative Save Location & Canonical Filename (Aligned with Approved Charters `P1`–`P5`):**
  * **Official Projects (`P1`–`P5`):** `02-Project-Charters/P<X>/Post-Project-Learning-Review.md` (e.g., `02-Project-Charters/P1/Post-Project-Learning-Review.md`, matching `P1-DEL-09` and `P3-DEL-07`). *(Reconciliation Note: This template enforces the exact path frozen in the approved `P1`–`P5` charters; minor table alignment with `DOC-P0-SYS-001 V1.1` Row 15 will be tracked under `P0-T029`/`P0-T035` without silently altering the frozen baseline.)*
  * **Major Assessable Labs / Flagship (`FLG`):** Store under the corresponding Post-G0 lab/Flagship folder using `Post-Project-Learning-Review.md` (or `<Lab-ID>-Learning-Review.md`).
  * **Archival Path:** `02-Project-Charters/P<X>/Archive/Post-Project-Learning-Review-v<M>.<m>.md` upon approved revision.
* **Authorized Scope Tokens:** Strictly `P1`, `P2`, `P3`, `P4`, `P5`, `FLG`, or authorized Phase 1–8 labs. Deprecated identifiers (`P7`, `P9`) are **strictly prohibited**.
* **Mandatory 10 Verbatim Headings (`ADR-P0-LEARNING-001`):** Every completed review **must** preserve all 10 exact section headings in Section 4 (`Project Summary` through `Next Learning Actions`). Omitting or merging any heading fails project acceptance criteria.
* **Competency Evidence Rule (`ADR-P0-COMP-001`):** Completing a project does **not** automatically verify a competency level. Section 4.7 (`Competency Assessment`) must record all **8 mandatory fields** (`Competency`, `Target Level`, `Self-Assessed Level`, `Evidence Source`, `Evidence Link`, `Verification Status`, `Verified Level`, `Gap/Next Action`) and reflect verified outcomes into `00-Governance/Competency-Matrix.md` strictly based on reviewed artifacts and demonstrated independent explanation.
* **Security & Manual Scanning (`P0-T009`, `ADR-P0-SEC-001`):** Default classification is `Private`. Exclude secrets, credentials, production data, and PII. Execute a **manual** `gitleaks` scan (`G:\Tools\gitleaks\gitleaks.exe`) prior to commit (automated pre-commit hooks are a planned future control and are **not** active).

---

<!-- ================= OPERATIONAL RECORD INSTANCE STARTS BELOW ================= -->

## 3. Review Instance Control Metadata `[REQUIRED]`

| Field | Recorded Value |
|---|---|
| **Document ID** `[REQUIRED]` | `<Project>-REV-LEARN-001` *(e.g., `P1-REV-LEARN-001`)* |
| **Title** `[REQUIRED]` | `P<X> — <Project Name> Post-Project Learning Review` |
| **Source Template** `[REQUIRED]` | `DOC-P0-TPL-007` (`V1.0`) |
| **Version** `[REQUIRED]` | `V1.0` |
| **Lifecycle Status** `[REQUIRED]` | `[Draft / In Review / Approved / Rejected / Superseded / Archived / Cancelled]` |
| **Classification** `[REQUIRED]` | `Private` *(Default per `P0-T009`)* |
| **Author (Learner / Engineer)** `[REQUIRED]` | `Mohammed (Owner)` |
| **Reviewer** `[REQUIRED for Competency Verification]` | `[Independent Technical / QA Reviewer]` |
| **Owner / Approver** `[REQUIRED]` | `Mohammed (Owner)` |
| **Submission Date** `[REQUIRED]` | `YYYY-MM-DD` |
| **Effective Date** `[REQUIRED]` | `[Pending Approval / YYYY-MM-DD upon sign-off]` |
| **Related Project Charter & Deliverable ID** `[REQUIRED]` | `[e.g., PC-P1-001 / P1-DEL-09 or PC-P3-001 / P3-DEL-07]` |
| **Guided Implementation Gate Confirmed (`ADR-P0-LEARNING-001`)** `[REQUIRED]` | `[Yes — All gated steps verified before advancement / No — Exceptions logged in Section 4.5]` |
| **Competency Matrix Sync Status (`ADR-P0-COMP-001`)** `[REQUIRED]` | `[Synced to 00-Governance/Competency-Matrix.md on YYYY-MM-DD / Pending Verification]` |
| **Repository Path** `[REQUIRED]` | `02-Project-Charters/P<X>/Post-Project-Learning-Review.md` |

---

## 4. Mandatory Ten-Section Post-Project Learning Review (`ADR-P0-LEARNING-001`) `[REQUIRED]`

> **Compliance Rule:** Do **not** rename, delete, or merge any of the ten required headings below (`1` through `10`).

### 1. Project Summary `[REQUIRED]`
* **Project Scope & Goal:** `[REQUIRED: Concise overview of the completed project/lab, primary architecture, and platform baseline (e.g., P1 Wazuh Strategy A; P4 safe automation; P5 local Ollama 3B–4B read-only RAG)]`
* **Execution Window (`ISO 8601-1:2019`):** `YYYY-MM-DD` to `YYYY-MM-DD`
* **Deliverables Completed & Acceptance Status:**

| Deliverable ID | Deliverable Name | Final Status (`Accepted` / `Conditional` / `Open`) | Verifiable Evidence Path / Commit Hash `[REQUIRED]` |
|---|---|---|---|
| `P<X>-DEL-01` | `[Deliverable title]` | `[Status]` | `[Relative repo path or commit hash]` |

### 2. What I Learned `[REQUIRED]`
Document concrete conceptual, architectural, security, and operational knowledge genuinely acquired during Guided Implementation (distinguishing deep understanding from surface familiarity):
1. **Core Concepts Mastered:** `[REQUIRED: Explain the "why" behind key mechanisms, protocols, detections, or workflows]`
2. **Operational & Security Realities (Profile C / Safety Controls):** `[REQUIRED: Practical insights from 32GB RAM / 4GB VRAM constraints, staggered VMs, safety gates, or sanitization]`
3. **Mental Model Shifts:** `[OPTIONAL: Misconceptions corrected during hands-on execution]`

### 3. Skills Demonstrated `[REQUIRED]`
Map hands-on technical skills strictly to reproducible artifacts (never list tools or skills without linked evidence):

| Skill / Operational Task `[REQUIRED]` | Tool / Technology & Version | Verified Demonstration Evidence (File / Test Case / Commit) `[REQUIRED]` | Independent Reproducibility (`Confirmed` / `Partial`) |
|---|---|---|---|
| `[e.g., Sysmon telemetry onboarding & alert triage]` | `[e.g., Wazuh vX.Y, Sysmon vX.Y]` | `[Path / TC-P1-001 / Commit hash]` | `[Confirmed / Partial]` |

### 4. Technical Decisions `[REQUIRED]`
Summarize key architectural, platform, tooling, or trade-off decisions applied during execution and link their detailed ADRs (`04-Risk-and-Decision-Management/ADRs/`) and index entries (`00-Governance/Decision-Register.md`):

| Decision / ADR ID | Decision Summary `[REQUIRED]` | Alternatives Rejected | Rationale & Observed Outcome `[REQUIRED]` | Status (`Accepted` / `Temporary` / `Superseded`) |
|---|---|---|---|---|
| `[ADR-P<X>-001 / P1-DEC-001]` | `[Chosen approach]` | `[Rejected option(s)]` | `[Why chosen and how it performed in practice]` | `[Status]` |

### 5. Problems & Solutions `[REQUIRED]`
Record real engineering obstacles, troubleshooting paths, root causes, and verified fixes encountered during the Guided Implementation Gate:

| Problem ID | Date (`YYYY-MM-DD`) | Symptom / Failure Observed `[REQUIRED]` | Verified Root Cause `[REQUIRED]` | Applied Solution & Verification Evidence `[REQUIRED]` | Prevention Control |
|---|---|---|---|---|---|
| `PRB-01` | `YYYY-MM-DD` | `[Exact sanitized error or failure]` | `[Verified cause, not guesswork]` | `[Fix applied + re-test / commit proof]` | `[How prevented in future runs]` |

### 6. Lessons Learned `[REQUIRED]`
Capture transferable engineering, governance, documentation, and workflow lessons (covering what worked well, what failed, and concrete feedback for downstream projects `P1`–`P5` or `Flagship`):
* **What Worked Well (Keep):** `[REQUIRED]`
* **What Needs Improvement (Change):** `[REQUIRED]`
* **Downstream Handoff Feedback (`P1`–`P5` / `FLG` / `Portfolio`):** `[REQUIRED: Actionable inputs for subsequent phases]`

### 7. Competency Assessment `[REQUIRED — ADR-P0-COMP-001 Exact 8-Field Schema]`

> **Verification Rule (`ADR-P0-COMP-001`):** Self-assessment alone is **never** sufficient for `Verified Level`. Assign `Verified Level` only after reviewing linked artifacts and confirming independent technical explanation. Add a supplementary test **only** where existing project/lab artifacts leave a genuine evidence gap.

| Competency `[REQUIRED]` | Target Level `[REQUIRED]` | Self-Assessed Level `[REQUIRED]` | Evidence Source `[REQUIRED]` | Evidence Link `[REQUIRED]` | Verification Status (`Pending` / `Verified` / `Partial` / `Gap Identified`) `[REQUIRED]` | Verified Level `[REQUIRED]` | Gap/Next Action `[REQUIRED]` |
|---|---|---|---|---|---|---|---|
| `[COMP-XX — Domain Name]` | `[Target]` | `[Self Level]` | `[e.g., P1 Wazuh Lab + Triage Notes]` | `[Relative path / Commit / TC-*]` | `[Status]` | `[Verified Level or Pending]` | `[Specific closure action or None]` |

### 8. Remaining Knowledge Gaps `[REQUIRED]`
Explicitly record concepts, tools, edge cases, or competencies **not** yet mastered or left out of bounded project scope (honest gap visibility prevents overclaiming in interviews or portfolios):

| Gap ID | Knowledge / Skill Gap Description `[REQUIRED]` | Severity (`Low` / `Medium` / `High`) | Impact on Target Role (SOC / Detection / AI-Sec) | Supplementary Evidence Needed? (`Yes` / `No`) |
|---|---|---|---|---|
| `GAP-01` | `[Concrete gap observed]` | `[Severity]` | `[Operational impact]` | `[Yes — specify / No]` |

### 9. Interview Questions & Answers `[REQUIRED]`
Prepare realistic technical and scenario-based interview questions (aligned with SOC Analyst, Detection Engineer, DFIR, and AI-Augmented Security roles) grounded strictly in work actually executed and verified in this project:

1. **Question 1 (Architecture / Design Trade-Off):** `[REQUIRED: Realistic technical interview question]`
   * **Evidence-Backed Answer:** `[REQUIRED: Concise, structured answer referencing real decisions, constraints, metrics, and limitations from this project]`
2. **Question 2 (Troubleshooting / Failure Analysis):** `[REQUIRED: Realistic debugging or incident scenario question]`
   * **Evidence-Backed Answer:** `[REQUIRED: Structured answer explaining root cause, verification steps, and prevention]`
3. **Question 3 (Security Controls / Limitations):** `[REQUIRED: Question testing honest awareness of boundaries, false positives, or safety controls]`
   * **Evidence-Backed Answer:** `[REQUIRED: Clear, candid answer without exaggerating scope]`

### 10. Next Learning Actions `[REQUIRED]`
Define prioritized, time-bound actions linking remaining gaps (`Section 4.8`) and competency targets (`Section 4.7`) into the next roadmap phase or project:

| Action ID | Priority (`P0`–`P2`) | Learning / Remediation Action `[REQUIRED]` | Linked Gap / Competency (`GAP-*` / `COMP-*`) | Target Phase / Date (`YYYY-MM-DD`) `[REQUIRED]` | Success Criterion |
|---|---|---|---|---|---|
| `NLA-01` | `P1` | `[Concrete study, lab, or supplementary verification task]` | `[GAP-01 / COMP-XX]` | `[Phase / YYYY-MM-DD]` | `[Objective proof of closure]` |

---

## 5. Instance Security, Sanitization, and Sign-Off `[REQUIRED]`

* [ ] All **10 mandatory headings** (`ADR-P0-LEARNING-001`) are present verbatim and completed factually.
* [ ] Section 4.7 (`Competency Assessment`) uses all **8 required fields** (`ADR-P0-COMP-001`) with zero unsupported competency upgrades.
* [ ] Portfolio eligibility note: Raw private notes remain in the Private Repository; any Phase 10 public derivative requires the 10-point `P0-T009` Public-Release Checklist.
* [ ] Zero secrets, credentials, real customer/production data, or PII appear in this review (`P0-T009`).
* [ ] **Manual** `gitleaks` scan (`ADR-P0-SEC-001` — `G:\Tools\gitleaks\gitleaks.exe`) executed prior to commit: `[Pass / Pending]` — Scan Timestamp: `[YYYY-MM-DDTHH:MM:SS±HH:MM (e.g., 2026-11-25T23:32:00+03:00)]`.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` | `[Submitted]` | `YYYY-MM-DD` | `[Commit Hash]` |
| **Reviewer** | `[Independent Technical / QA Reviewer]` | `[Verified / Pending]` | `[YYYY-MM-DD / Pending]` | `[Ref]` |
| **Approver** | `Mohammed (Owner)` | `[Approved / Pending]` | `[YYYY-MM-DD / Pending]` | `[Commit Hash]` |

---

## 6. Instance Change Log `[REQUIRED]`

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `YYYY-MM-DD` | `Mohammed (Owner)` | `[Reviewer]` | Initial Post-Project Learning Review. | `Mohammed (Owner)` / `[Status]` |

---

<!-- ================= MASTER TEMPLATE GOVERNANCE FOOTER ================= -->

## 7. Master Template Review and Approval (`DOC-P0-TPL-007`)

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) | Authored `DOC-P0-TPL-007 V1.0` aligned with `DOC-P0-SYS-001 V1.1`, `ADR-P0-LEARNING-001`, `ADR-P0-COMP-001`, `P1`–`P5` approved charters, `Backlog_v1.3.md` (`P0-T025`), and ISO 9001:2026 / 27001:2022/Amd 1:2024 / 15289:2019 / 8601-1:2019 | Submitted (`In Review`) | `2026-11-25` | `Pending Commit` |
| **Reviewer** | Independent QA Audit Function | Structural audit and non-sensitive sample validation gate (`P0-T026`) | `Pending P0-T026 Validation` | `TBD` | `TBD` |
| **Approver** | `Mohammed (Owner)` | Final template approval following successful `P0-T026` sample validation | `Pending Approval` | `TBD` | `TBD` |

---

## 8. Master Template Change Log (`DOC-P0-TPL-007`)

| Version | Submission Date | Author | Reviewer | Summary of Changes | Approver / Status |
|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | Engineering Process Consultant | Independent QA Audit Function *(Pending)* | Initial ISO-aligned `Post-Project Learning Review Template` (`DOC-P0-TPL-007`) created for `P0-T025` (`WP-05` / `DEL-P0-006`) enforcing all 10 verbatim `ADR-P0-LEARNING-001` headings, all 8 verbatim `ADR-P0-COMP-001` competency fields, canonical `02-Project-Charters/P<X>/Post-Project-Learning-Review.md` charter path with documented reconciliation note, separated template vs. instance metadata, and manual `gitleaks` gate (`ADR-P0-SEC-001`). | `Mohammed (Owner)` / `In Review` *(Pending `P0-T026`)* |
