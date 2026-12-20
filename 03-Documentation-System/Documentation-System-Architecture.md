# Documentation System Architecture and Control Standard

## 1. Document Control and Metadata

| Field | Value |
|---|---|
| **Document ID** | `DOC-P0-SYS-001` |
| **Title** | Documentation System Architecture and Control Standard |
| **Version** | `V1.2` |
| **Status** | `Approved` |
| **Classification** | `Private` (Default per `P0-T009`) |
| **Author** | Engineering Process Consultant (AI-Assisted Authoring) |
| **Reviewer** | Independent QA Audit Function |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-05` / `P0-T022` |
| **Deliverable** | `DEL-P0-006` — Documentation system and templates |
| **Dependency** | `P0-T005` (`Done`) |
| **Submission Date** | `2026-12-10` |
| **Effective Date** | `2026-12-10` |
| **Repository Path** | `03-Documentation-System/Documentation-System-Architecture.md` |
| **Baseline Reference** | `Master_Roadmap_V2_0_Engineering_Baseline_AR.docx` (12 Nov 2026); `Backlog_v1.3.md`; `WBS_v1.3.md` |
| **Supersedes** | `DOC-P0-SYS-001 V1.1` *(Archived at `03-Documentation-System/Archive/Documentation-System-Architecture-v1.1.md`)* |

---

## 2. Purpose, Scope, and Governance Boundaries

### 2.1 Purpose
This standard establishes the controlled documentation architecture, authoritative repository locations, naming conventions, unique identifier grammar, versioning lifecycle, information classification controls, and template governance for **Master Roadmap V2.0 (Roadmap 365 — Cyber Defense + AI Engineering)**.

It operationalizes ISO-aligned document control practices so that every governance baseline, project charter, register, template, operational log, and quality evidence record across Phases 0–10 has a single, unambiguous location, clear ownership, and auditable traceability without duplication or silent overwrites.

### 2.2 Scope and Authorized Program Identifiers
This standard applies to all controlled documentation authored, maintained, reviewed, or archived inside the private system-of-record repository (`G:\Master Roadmap V2.0`, synchronized with `origin/main`), and governs the sanitization handoff boundary for the external public portfolio.

Authorized program identifiers are strictly restricted to:
* **Phase 0 Governance & Planning:** `P0` — **`WP-01` through `WP-10`**; **`DEL-P0-001` through `DEL-P0-012`**; tasks **`P0-T001` through `P0-T042`** (including `WP-10` / `DEL-P0-012` covering `P0-T041` and `P0-T042` per `WBS_v1.3.md` and `Backlog_v1.3.md`).
* **Official Technical Projects (Five Projects Only):**
  * `P1` — SOC Lab & SIEM (`P1-DEC-001` Strategy A: Wazuh is the mandatory local SIEM; Microsoft Sentinel / KQL is a deferred optional future extension outside P1 acceptance criteria).
  * `P2` — Detection Engineering.
  * `P3` — Incident Response & DFIR.
  * `P4` — Vulnerability Management & Automation.
  * `P5` — AI + Cybersecurity.
* **Program Capstone & External Release Phases:**
  * `Flagship` (Token: `FLG`) — Phase 9: Integrated AI-Augmented SOC.
  * `Public Sanitized Portfolio` — Phase 10: Physically separate external repository containing approved sanitized derivatives only.
* **Prohibited Identifiers:** Legacy identifiers (`P7`, `P9`) are permanently deprecated and strictly prohibited in all folder names, filenames, document IDs, headers, templates, and cross-references.

### 2.3 Phase 0 Execution Boundary
During Phase 0, this documentation system governs **planning, architecture, governance, and template preparation exclusively**. Approving this standard or creating downstream templates (`P0-T023` through `P0-T026`) **does not authorize** technical lab deployment, virtual machine provisioning, tool installation, or execution of Projects `P1`–`P5` or Phase 1.

Technical execution may commence **only** after a formally documented `Approved` Gate **G0** decision (`P0-T040`) with zero unresolved critical failures and completion of Phase 0 closure handoff (`WP-10` / `DEL-P0-012`: `P0-T041`, `P0-T042`).

### 2.4 Documentation Governance Roles
Roles are strictly separated across authoring, quality verification, and formal approval to prevent self-approval:

| Role | Designated Party | Core Responsibilities |
|---|---|---|
| **Author** | `Mohammed (Owner)` or Engineering Process Consultant | Drafts and updates controlled documents and templates, maintains cross-references, and executes **manual** secret scanning (`gitleaks`) prior to submission (`ADR-P0-SEC-001`). |
| **Reviewer** | Independent QA / Engineering Auditor | Performs objective quality, ISO alignment, factual accuracy, and acceptance-criteria audits on `In Review` artifacts; logs findings and verifies remediation. Cannot approve baselines. |
| **Approver** | `Mohammed (Owner)` | Holds sole authority to classify, approve (`Approved`), reject (`Rejected`), cancel (`Cancelled`), archive (`Archived`), or authorize Phase 10 public derivative releases. |

---

## 3. Normative References and ISO Alignment

### 3.1 Internal Governance References
This standard inherits from — and must remain strictly synchronized with — the following authoritative project documents:
1. `07-Reference-and-Standards/Master_Roadmap_V2_0_Engineering_Baseline_AR.docx` — Master Roadmap V2.0 Engineering Baseline (`12 Nov 2026`, read-only reference).
2. `00-Governance/Backlog_v1.3.md` (`GOV-P0-BKL-001`, `V1.3`, `Approved`) — Active Phase 0 Execution Backlog (`P0-T001`–`P0-T042`).
3. `00-Governance/WBS_v1.3.md` (`GOV-P0-WBS-001`, `V1.3`, `Approved`) — Active Phase 0 Work Breakdown Structure (`WP-01`–`WP-10`, `DEL-P0-001`–`DEL-P0-012`).
4. `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`) — Authoritative rules for version numbering, change records, and approval states.
5. `01-Phase-0-Execution/Phase-0-Private-vs-Public-Policy.md` (`P0-T009`) — Authoritative classification boundary and 10-point Public-Release Checklist.
6. `01-Phase-0-Execution/Phase-0-Folder-Structure-Checklist.md` (`P0-T005`) — Foundational folder governance record.
7. `00-Governance/Decision-Register.md` (`V1.1`, frozen until `P0-T028`) — Program Decision Index containing `ADR-P0-LEARNING-001`, `ADR-P0-COMP-001`, `ADR-P0-BACKUP-001`, and `ADR-P0-SEC-001` (manual Gitleaks scanning baseline).
8. `01-Phase-0-Execution/Phase-0-Charters-Integrated-Review.md` (`P0-REV-CHARTERS-002`, `P0-T021`) — Final baseline freeze record for `P1` (`V1.3`), `P2`–`P4` (`V1.2`), and `P5` (`V1.1`).

### 3.2 ISO Standards Alignment Matrix
This architecture applies four international standards directly within repository structure, metadata headers, timestamps, and control workflows:

| Standard | Normative Clause(s) | Practical Implementation in Master Roadmap V2.0 |
|---|---|---|
| **ISO 9001:2026** | Clause 7.5 (Documented Information — Creation, Updating, and Control) | Standardized metadata headers separating `Submission Date` and `Effective Date`, distinct `Author`/`Reviewer`/`Approver` accountability, unique non-reusable IDs, formal lifecycle states (including `Rejected` and `Cancelled`), baseline immutability, and dedicated `Archive/` retention preventing unintended use of obsolete documents. |
| **ISO/IEC 27001:2022/Amd 1:2024** | Clause 7.5; Annex `A.5.12` (Classification), `A.5.13` (Labelling), `A.5.37` (Documented Operating Procedures) | Mandatory security classification (`Private` default, `Public Eligible`, `Never Publish`) labeled in every header; zero-secret/zero-PII discipline enforced via manual `gitleaks` scanning (`ADR-P0-SEC-001`) and `.gitignore`; safe-operation/rollback records in `P4` and read-only local RAG boundaries in `P5`. |
| **ISO/IEC/IEEE 15289:2019** | Content of Life-Cycle Information Items | Standardized, repeatable templates for engineering logs, weekly reviews, ADRs, risk registers, test cases, incident cases, and 10-section post-project learning reviews ensuring end-to-end lifecycle traceability across `P1`–`P5`. |
| **ISO 8601-1:2019** | Date, Time, and Timezone Representation | Mandatory calendar dates (`YYYY-MM-DD`), ISO weeks (`YYYY-W<WW>`), and explicit timestamp + timezone notation (`YYYY-MM-DDTHH:MM:SS±HH:MM` or UTC `Z`) for logs, audit trails, scan records, and incident timelines. |

---

## 4. Documentation System Architecture and Repository Map

### 4.1 Four-Layer Architectural Model
To maintain a **Single Source of Truth (SSOT)** and prevent overlap across top-level directories, all program documentation is organized into four logical control layers:

1. **Layer 1 — Governance Baselines & Master References (`00-Governance/`, `07-Reference-and-Standards/`):** Authoritative approved program baselines (`WBS`, `Backlog`, `Decision-Register` index, `Competency-Matrix`) and read-only master reference documents.
2. **Layer 2 — Documentation System & Controlled Templates (`03-Documentation-System/`):** This control standard (`DOC-P0-SYS-001`), reusable operational templates (`Templates/`), non-sensitive validation samples (`Samples/`), and archived versions of documentation standards and templates (`Archive/`).
3. **Layer 3 — Domain Control & Phase 0 Execution Records (`01-Phase-0-Execution/`, `02-Project-Charters/`, `04-Risk-and-Decision-Management/`, `05-Evidence-and-Quality/`, `06-Project-Management/`):** Active domain registers, approved project charters, Phase 0 evidence and audit records, detailed ADRs and risk artifacts, QA/RTM/Gate G0/closure records, and project tracking logs.
4. **Layer 4 — Post-G0 Technical Delivery & External Release (Logical — Not Provisioned in Phase 0):** Dedicated project execution workspaces for `P1`–`P5` and `Flagship` (created only after Gate `G0` approval and `WP-10` closure), plus the physically separate **Public Sanitized Portfolio** repository (Phase 10).

### 4.2 Authoritative Directory Structure (`03-Documentation-System/`)
*(Status Note: Subdirectories `Templates/`, `Samples/`, and `Archive/` are provisioned with tracked `.gitkeep` placeholders as part of `P0-T022` closure; template files inside `Templates/` and validation samples inside `Samples/` are populated sequentially under `P0-T023`–`P0-T026`.)*

```text
03-Documentation-System/
├── README.md                                        # Directory summary (consolidated update deferred to pre-G0 pass)
├── Documentation-System-Architecture.md             # DOC-P0-SYS-001 — This control standard (P0-T022)
├── Templates/                                       # Provisioned (.gitkeep) — Controlled templates (P0-T023–P0-T025)
│   ├── Daily-Experiment-Log-Template.md             # DOC-P0-TPL-001 (P0-T023)
│   ├── Weekly-Review-Template.md                    # DOC-P0-TPL-002 (P0-T023)
│   ├── ADR-Template.md                              # DOC-P0-TPL-003 (P0-T024)
│   ├── Risk-Register-Template.md                    # DOC-P0-TPL-004 (P0-T024)
│   ├── Test-Case-Template.md                        # DOC-P0-TPL-005 (P0-T024)
│   ├── Incident-Case-Template.md                    # DOC-P0-TPL-006 (P0-T025)
│   └── Post-Project-Learning-Review-Template.md     # DOC-P0-TPL-007 (P0-T025)
├── Samples/                                         # Provisioned (.gitkeep) — Non-sensitive samples (P0-T026)
└── Archive/                                         # Provisioned (.gitkeep) — Superseded approved baselines
```

### 4.3 Cross-Directory Boundary Reconciliation (SSOT Rule)
To eliminate ambiguity across existing top-level directories, the following **Single Source of Truth (SSOT)** boundaries are binding:

* **`00-Governance/` (Governance Baselines & Master Indexes):** Sole authoritative location for `WBS_v*.md`, `Backlog_v*.md`, `Competency-Matrix.md` (frozen at `V1.0` until `P0-T030`), and **`Decision-Register.md`** (frozen at `V1.1` until `P0-T028`).
* **Decision Index vs. Detailed ADRs Separation (Mandatory Rule):**
  * **`00-Governance/Decision-Register.md`** functions exclusively as the **Master Decision Index (Summary Register)** — maintaining the authoritative registry of all Decision/ADR IDs, titles, statuses, dates, reassessment conditions, and links to detailed records across the program.
  * **`04-Risk-and-Decision-Management/ADRs/`** functions exclusively as the repository for **Detailed Individual ADR Files** (`ADR-<Scope>-<NNN>-<Short-Title>.md`) — containing full problem context, alternatives evaluated, architectural trade-offs, rationale, consequences, and linked evidence. Every detailed ADR created in `04-Risk-and-Decision-Management/ADRs/` must be indexed by one summary row in `00-Governance/Decision-Register.md`; full ADR narratives must **never** be duplicated inside the summary register.
* **`01-Phase-0-Execution/`:** Retains Phase 0 execution records, independent/integrated charter review reports, foundational policies (`P0-T003`, `P0-T009`), and tool verification outputs (`gitleaks` JSON evidence).
* **`02-Project-Charters/`:** Holds the five approved project charters under `P1/` through `P5/` with per-project `Archive/` folders (`DEL-P0-005`).
* **`03-Documentation-System/`:** Holds this standard, controlled templates, and `P0-T026` validation samples. Live operational logs and live registers are never stored here.
* **`04-Risk-and-Decision-Management/`:** Authoritative home for the active `Risk-Register.md` (`P0-T027`), detailed individual ADR files (`ADRs/`), Risk Review records, and the Decision & Change Management Process (`P0-T029`).
* **`05-Evidence-and-Quality/`:** Authoritative home for the Requirement Traceability Matrix (`RTM`, `P0-T035`), Quality Assurance Checklists (`P0-T037`), Phase 0 Evidence Index (`P0-T038`), Gate G0 Review and Decision Records (`P0-T039`, `P0-T040`), Phase 0 test/verification records, and Phase 0 Closure / Phase 1 Readiness Handoff verification (`WP-10` / `DEL-P0-012`: `P0-T041`, `P0-T042`).
* **`06-Project-Management/`:** Authoritative home for execution schedules, milestone/progress tracking, and operational log instances (`Daily-Logs/` and `Weekly-Reviews/`, provisioned when active tracking starts).

---

## 5. Master Document Taxonomy and Location Registry

Every document type across Master Roadmap V2.0 is governed by the authoritative location, archival path, naming rule, versioning pattern, default classification, and source linkage below:

| # | Document Type | Authoritative Location | Archive Location | Naming Pattern | Versioning Rule | Default Classification | Source Template / Task |
|---|---|---|---|---|---|---|---|
| 1 | **Governance Baselines (`WBS`, `Backlog`)** | `00-Governance/` | `00-Governance/Archive/` | `<Name>_v<M>.<m>.md` (e.g., `Backlog_v1.3.md`) | `V<M>.<m>` per `P0-T003`; archive prior baseline via `git mv` | `Private` | Governance Baseline (`P0-T011`/`P0-T012`) |
| 2 | **Master Decision Index & Competency Register** | `00-Governance/` | `00-Governance/Archive/` | `Decision-Register.md` *(Summary Index)*; `Competency-Matrix.md` | `V<M>.<m>` in header; archive versioned snapshot on approved upgrade | `Private` | `P0-T028`, `P0-T030` |
| 3 | **Phase 0 Execution & Policy Records** | `01-Phase-0-Execution/` | `01-Phase-0-Execution/Archive/` | `Phase-0-<Topic>-<Type>.md` | `V<M>.<m>` | `Private` | `WP-01`–`WP-04` Records |
| 4 | **Project Charters (`P1`–`P5`)** | `02-Project-Charters/P<X>/` | `02-Project-Charters/P<X>/Archive/` | `P<X>-<Project-Name>-Charter.md` (stable active filename) | `V<M>.<m>` in header; archive prior copy as `P<X>-<Name>-Charter-v<M>.<m>.md` | `Private` | Charter Standard (`DEL-P0-005`) |
| 5 | **Documentation System Standard** | `03-Documentation-System/` | `03-Documentation-System/Archive/` | `Documentation-System-Architecture.md` | `V<M>.<m>` | `Private` | `P0-T022` (This Standard) |
| 6 | **Controlled Templates** | `03-Documentation-System/Templates/` | `03-Documentation-System/Archive/` | `<Document-Type>-Template.md` | `V<M>.<m>` | `Private` | `P0-T023`, `P0-T024`, `P0-T025` |
| 7 | **Template Validation Samples** | `03-Documentation-System/Samples/` | `03-Documentation-System/Archive/` | `Sample-<Document-Type>-<YYYY-MM-DD>.md` | `V<M>.<m>` (Mandatory `NON-SENSITIVE SAMPLE` banner) | `Private` | `P0-T026` |
| 8 | **Daily Experiment Log** | `06-Project-Management/Daily-Logs/` *(Active/Post-G0)* | Append-only chronological record | `DELOG-<YYYY-MM-DD>-<Scope>.md` | `V1.0` (amended via timestamped log note only) | `Private` | `Daily-Experiment-Log-Template.md` (`P0-T023`) |
| 9 | **Weekly Review** | `06-Project-Management/Weekly-Reviews/` *(Active/Post-G0)* | Append-only chronological record | `WREV-<YYYY>-W<WW>.md` (ISO 8601-1 week) | `V1.0` (amended via dated note only) | `Private` | `Weekly-Review-Template.md` (`P0-T023`) |
| 10 | **Detailed Architecture Decision Record (ADR)** | `04-Risk-and-Decision-Management/ADRs/` *(Detailed Specs)* | `04-Risk-and-Decision-Management/Archive/` | `ADR-<Scope>-<NNN>-<Short-Title>.md` | `V<M>.<m>`; indexed in `00-Governance/Decision-Register.md` | `Private` | `ADR-Template.md` (`P0-T024`) |
| 11 | **Risk Register & Risk Reviews** | `04-Risk-and-Decision-Management/` | `04-Risk-and-Decision-Management/Archive/` | `Risk-Register.md`; `Risk-Review-<YYYY-MM-DD>.md` | `V<M>.<m>` | `Private` | `Risk-Register-Template.md` (`P0-T024`/`P0-T027`) |
| 12 | **Decision & Change Management Process** | `04-Risk-and-Decision-Management/` | `04-Risk-and-Decision-Management/Archive/` | `Decision-and-Change-Management-Process.md` | `V<M>.<m>` | `Private` | `P0-T029` |
| 13 | **Test Case & Verification Records** | `05-Evidence-and-Quality/Test-Cases/` (P0) or `<Project-Root>/P<X>/Testing/` *(Post-G0)* | `05-Evidence-and-Quality/Archive/` or Project `Archive/` | `TC-<Scope>-<NNN>-<Short-Title>.md` | `V<M>.<m>` | `Private` | `Test-Case-Template.md` (`P0-T024`) |
| 14 | **Incident Case Record** | `<Project-Root>/P<X>/Incidents/` *(Post-G0: `P3`/`FLG`)* | Immutable case record (versioned amendments only) | `INC-<Scope>-<YYYYMMDD>-<NNN>.md` | `V<M>.<m>` | `Private` | `Incident-Case-Template.md` (`P0-T025`) |
| 15 | **Post-Project Learning Review** | `02-Project-Charters/P<X>/` *(Post-G0: mandatory for `P1`–`P5`)* | `02-Project-Charters/P<X>/Archive/` | `Post-Project-Learning-Review.md` *(archived as `Post-Project-Learning-Review-v<M>.<m>.md`)* | `V<M>.<m>` (Mandatory 10 headings per `ADR-P0-LEARNING-001`) | `Private` | `Post-Project-Learning-Review-Template.md` (`P0-T025`) |
| 16 | **RTM, QA, Evidence Index, Gate G0 & Phase 0 Closure (`WP-08`–`WP-10`)** | `05-Evidence-and-Quality/` | `05-Evidence-and-Quality/Archive/` | `Phase-0-<Artifact-Name>.md` (e.g., `Phase-0-RTM.md`, `Phase-0-Evidence-Index.md`, `Phase-0-Gate-G0-Decision.md`, `Phase-0-Closure-Handoff.md`) | `V<M>.<m>` | `Private` | `P0-T035`, `P0-T037`–`P0-T042` (`DEL-P0-010`–`DEL-P0-012`) |
| 17 | **Specialized Security & AI Records (`P4`/`P5`)** | `<Project-Root>/P4/Audit-Logs/` & `<Project-Root>/P5/Evaluation/` *(Post-G0)* | Project `Archive/` | `P4-Audit-<YYYYMMDD>-<RunID>.md`; `P5-Model-Card.md`; `P5-Eval-Dataset-Spec.md` | `V<M>.<m>` (Safe automation & read-only local RAG controls) | `Private` | Approved `P4`/`P5` Charters |
| 18 | **Reference Engineering Baseline (Read-Only)** | `07-Reference-and-Standards/` | Never modified or overwritten | Original baseline filename preserved | Read-only external/master baseline | `Private` | Master Baseline (`12 Nov 2026`) |
| 19 | **Public Sanitized Portfolio Derivatives** | Separate Public Repository *(Phase 10 Only)* | Separate Public Git History | Sanitized README, architecture, and synthetic docs per `P0-T009` | Controlled release tags after 10-point checklist approval | `Public Eligible` *(after approval)* | `P0-T009` Release Checklist |

---

## 6. Naming Conventions and Unique Identification Rules

### 6.1 File and Directory Naming Rules
1. **Standard Character Set & Casing:** Use ASCII English letters (`A-Z`, `a-z`), digits (`0-9`), and hyphens (`-`) in **Title-Kebab-Case** for all newly created files and directories (e.g., `Daily-Experiment-Log-Template.md`, `Risk-Register.md`).
2. **Legacy Underscore Exception:** Underscores (`_`) are permitted **only** where already established by approved baselines (`Backlog_v1.3.md`, `WBS_v1.3.md`, `Master_Roadmap_V2_0_Engineering_Baseline_AR.docx`). Do not introduce underscores in new Markdown filenames.
3. **Prohibited Characters:** Spaces, Arabic/non-ASCII characters, and shell/URI-unsafe symbols (`@`, `#`, `&`, `%`, `*`, `?`, `:`, `/`, `\`) are strictly prohibited in filenames.
4. **Canonical Active Filename Stability:** Active project charters, standards, templates, and registers keep a stable canonical filename (without a version number in the active filename) so internal cross-references remain unbroken across revisions. Version suffixes (`-v<M>.<m>`) are applied when archiving superseded approved snapshots into `Archive/` (with the documented exception of `Backlog_v<M>.<m>.md` and `WBS_v<M>.<m>.md` in `00-Governance/`).
5. **Template and Sample Distinction:**
   * Every reusable template **must** end with `-Template.md`.
   * Every validation sample (`P0-T026`) **must** begin with `Sample-` and include an explicit top banner (`NON-SENSITIVE SYNTHETIC SAMPLE — NOT OPERATIONAL EVIDENCE`).

### 6.2 Date, Time, and Timezone Representation (ISO 8601-1:2019)
All dates and timestamps must strictly adhere to **ISO 8601-1:2019**:
* **Calendar Date:** `YYYY-MM-DD` (e.g., `2026-11-25`) — mandatory in all metadata tables, review records, change logs, and dated filenames.
* **Timestamp with Explicit Timezone Offset (Local or UTC):**
  * Local offset format: `YYYY-MM-DDTHH:MM:SS±HH:MM` (e.g., `2026-11-25T19:00:00+03:00`).
  * UTC format: `YYYY-MM-DDTHH:MM:SSZ` (e.g., `2026-11-25T16:00:00Z`).
  * **Mandatory Scope:** Required in all Incident Case timelines (`P3`/`Flagship`), `P4` structured audit logs, `gitleaks` scan evidence records, and time-sensitive daily experiment entries. Timestamps without an explicit timezone indicator (`Z` or `±HH:MM`) are non-compliant.
* **Compact Identifier Date:** `YYYYMMDD` (e.g., `20261125`) — permitted solely inside structured record IDs and filenames (`INC-P3-20261125-001`, `P4-Audit-20261125-001`).
* **ISO Week Token:** `YYYY-W<WW>` (e.g., `2026-W48`) — mandatory for `Weekly Review` filenames and IDs.
* **Prohibited Formats:** Locale-ambiguous strings (`DD/MM/YY`, `MM-DD-YYYY`, 12-hour `AM/PM` times without timezone, or month names in filenames) are prohibited.

### 6.3 Unique Document Identifier (ID) Grammar
All identifiers are **permanent, globally unique, and strictly non-reusable** (`P0-T003` Rule 1.6). If an artifact is `Rejected`, `Cancelled`, or `Superseded`, its ID is permanently retired and recorded with its terminal status.

| Artifact Class | Canonical ID Pattern | Valid Example(s) | Authorized Scope Tokens |
|---|---|---|---|
| **Governance Baseline** | `GOV-<Scope>-<TYPE>-<NNN>` | `GOV-P0-BKL-001`, `GOV-P0-WBS-001` | `P0` |
| **Documentation System Standard** | `DOC-<Scope>-SYS-<NNN>` | `DOC-P0-SYS-001` | `P0` |
| **Controlled Template** | `DOC-<Scope>-TPL-<NNN>` | `DOC-P0-TPL-001` through `DOC-P0-TPL-007` | `P0` |
| **Project Charter** | `PC-<Project>-<NNN>` | `PC-P1-001` through `PC-P5-001` | `P1`–`P5` |
| **Review / Audit Record** | `<Scope>-REV-<TOPIC>-<NNN>` | `P0-REV-CHARTERS-001`, `P0-REV-CHARTERS-002` | `P0`, `P1`–`P5`, `FLG` |
| **Architecture Decision Record** | `ADR-<Scope>-<TOPIC/NNN>` | `ADR-P0-SEC-001`, `ADR-P0-LEARNING-001`, `ADR-P1-001` | `P0`, `P1`–`P5`, `FLG` |
| **Risk Register Entry** | `RSK-<Scope>-<NNN>` | `RSK-P0-001`, `RSK-P4-003` | `P0`, `P1`–`P5`, `FLG` |
| **Test Case Record** | `TC-<Scope>-<NNN>` | `TC-P0-001`, `TC-P2-014` | `P0`, `P1`–`P5`, `FLG` |
| **Incident Case Record** | `INC-<Scope>-<YYYYMMDD>-<NNN>` | `INC-P3-20261210-001` | `P3`, `FLG` |
| **Daily Experiment Log** | `DELOG-<YYYY-MM-DD>-<Scope>` | `DELOG-2026-12-01-P1` | `P0`, `P1`–`P5`, `FLG` |
| **Weekly Review** | `WREV-<YYYY>-W<WW>` | `WREV-2026-W49` | Program-Wide |
| **Evidence Index Entry** | `EVD-<Scope>-<NNN>` | `EVD-P0-001` | `P0`, `P1`–`P5`, `FLG` |
| **Change Request / Record** | `CHG-<Scope>-<NNN>` | `CHG-P0-001` | `P0`, `P1`–`P5`, `FLG` |

### 6.4 Mandatory ISO Document Control Header
Every controlled document and template created under this system must open with a standardized metadata table containing, at minimum, the following fields (ISO 9001:2026 Clause 7.5 & ISO/IEC 27001:2022/Amd 1:2024 Annex A.5.13):

| Mandatory Field | Control Requirement |
|---|---|
| `Document ID` | Unique permanent ID conforming to Section 6.3. |
| `Version` | Controlled version string formatted as `V<major>.<minor>` (`P0-T003`). |
| `Status` | One valid lifecycle state per Section 7.2 (`Draft`, `In Review`, `Approved`, `Rejected`, `Superseded`, `Archived`, `Cancelled`). |
| `Classification` | One valid security label: `Private` (default), `Public Eligible`, or `Never Publish` (`P0-T009`). |
| `Author` / `Reviewer` / `Owner (Approver)` | Explicitly separated roles preventing unreviewed self-approval. |
| `Submission Date` | ISO 8601-1:2019 date (`YYYY-MM-DD`) when the current version was submitted for review. |
| `Effective Date` | ISO 8601-1:2019 date (`YYYY-MM-DD`) when `Approved` by Owner (`Pending Approval` until signed off). |
| `Related Task / Project / Deliverable` | Traceable link to WBS/Backlog ID (e.g., `P0-T022` / `WP-05` / `DEL-P0-006` or `P1`–`P5`). |
| `Repository Path` | Canonical relative path inside the Private Repository. |

---

## 7. Versioning, Lifecycle States, and Archiving Policy

Inheriting and operationalizing `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`), all controlled documents follow strict version control, lifecycle transitions, and archival immutability.

### 7.1 Version Numbering (`V<major>.<minor>`)
1. **Standard Format:** All controlled documents use `V<major>.<minor>` (e.g., `V1.0`, `V1.1`, `V2.0`), aligned with existing program baselines (`P0-T003` Rule 1.2).
2. **Initial Submission (`V1.0`):** A newly authored controlled deliverable submitted for initial review is assigned `V1.0` with status `In Review`. If QA review identifies defects prior to approval, the remediated submission increments to `V1.1` (`In Review`) with full change-log traceability.
3. **Minor Version Increment (`V1.0` -> `V1.1`):** Applied for QA defect remediation, approved clarifications, typographical fixes, cross-reference reconciliations, or controlled refinements that do **not** alter approved scope, architecture, or acceptance intent (`P0-T003` Rule 1.4).
4. **Major Version Increment (`V1.x` -> `V2.0`):** Applied for approved material changes to scope, architecture, baseline purpose, deliverable structure, or governance constraints that alter downstream interpretation (`P0-T003` Rule 1.3).

### 7.2 Document Lifecycle States

| Lifecycle State | Operational Meaning | Permitted Actions | Exit / Transition Rule |
|---|---|---|---|
| **`Draft`** | Active initial authoring or major revision in progress; incomplete or unverified. | Editing, structural refinement, internal consistency checks. Cannot be cited as a baseline. | Author completes required sections, executes manual `gitleaks` scan, sets `Submission Date`, and submits as `In Review`. |
| **`In Review`** | Complete artifact submitted for formal QA verification and Owner review (`P0-T003` Rule 3.1). | Independent QA audit, finding documentation, and acceptance-criteria verification. | Approver issues `Approved`, returns for rework (`Draft` / remediated `V1.x`), rejects (`Rejected`), or terminates (`Cancelled`). |
| **`Approved`** | Formally verified against acceptance criteria and signed off by `Mohammed (Owner)` with recorded `Effective Date` and Git commit reference (`P0-T003` Rule 3.2). | Active operational baseline and downstream dependency anchor. **Direct silent editing is prohibited.** | Any subsequent approved revision requires archiving this exact version into `Archive/` first, then promoting the new version. |
| **`Rejected`** | Formally declined during review or QA audit due to critical non-compliance, architectural conflict, or unmet acceptance criteria. | Read-only review record preserving the rejection rationale and required corrective actions; prohibited from operational use. | Either remediated into a new version (`Draft` -> `In Review` with incremented version) or formally closed as `Cancelled`. |
| **`Superseded`** | Previously `Approved` document replaced by a newer approved version or superseding decision/ADR. | Read-only transition state referencing the superseding version/ID; prohibited from operational reliance. | Relocate immediately into the corresponding `Archive/` folder (`Archived`). |
| **`Archived`** | Historical approved baseline retained inside `Archive/` for audit lineage and ISO 9001:2026 Clause 7.5 traceability. | Read-only historical reference only. Strictly prohibited from active editing or operational reuse. | Permanent historical retention inside the Private Repository. |
| **`Cancelled`** | Permanently discontinued prior to approval or formally retired without replacement (e.g., scope descoping via approved change record). | Read-only record documenting cancellation rationale, date, and Owner decision. Its Document ID is **permanently retired** and never reused. | Terminal state; retained in repository history or moved to `Archive/` with `Cancelled` status clearly marked in the header. |

### 7.3 Immutability, Archiving, and Git Commit Discipline
1. **No Silent Overwrites of Approved Baselines (`P0-T003` Rule 1.5):** Never overwrite an `Approved` baseline file in place without preserving the prior approved version and recording a corresponding change-log entry. *(Note: Pre-approval `In Review` iterations such as `V1.0` -> `V1.1` prior to first baseline approval are tracked via Git history and Section 12 Change Log without requiring an `Archive/` copy until an `Approved` baseline exists.)*
2. **Git-Tracked Archiving:** Before promoting a revised version of an `Approved` baseline, preserve the prior approved version inside the directory's `Archive/` folder (e.g., `00-Governance/Archive/`, `02-Project-Charters/P<X>/Archive/`, `03-Documentation-System/Archive/`) using `git mv` (for version-suffixed baselines) or an immutable version-suffixed snapshot (`<Canonical-Name>-v<M>.<m>.md`) so full Git lineage remains intact.
3. **No Implicit Approval (`P0-T003` Rule 1.7):** Committing or pushing a file to Git does **not** constitute approval. Status remains `In Review` and `Effective Date` remains `Pending Approval` until explicit Owner sign-off is recorded in Section 11.
4. **Standard Commit Message Convention:** Every documentation commit must carry a traceable scope and task/document reference:
   * Pattern: `Docs(<Scope>): <Concise imperative action> (<Task/Doc ID>)`
   * Example: `Docs(P0): Approve DOC-P0-SYS-001 V1.1 architecture and close P0-T022`

---

## 8. Information Classification, Security, and Sanitization Controls (ISO/IEC 27001:2022/Amd 1:2024)

Inheriting and operationalizing `01-Phase-0-Execution/Phase-0-Private-vs-Public-Policy.md` (`P0-T009`), every document in Master Roadmap V2.0 is governed by mandatory classification, labeling, secret-scanning, and domain-specific safety rules.

### 8.1 Information Classification Levels (Annex A.5.12 & A.5.13)

| Classification Level | Scope & Examples | Handling & Storage Rule |
|---|---|---|
| **`Private`** *(Mandatory Default)* | Master Roadmap, Phase 0 governance baselines, daily/weekly logs, ADRs, risk/decision/competency registers, internal lab inventories, raw telemetry, PCAPs, screenshots, hostnames, internal IPs, and all unreviewed drafts. | Retained exclusively inside the Private Repository (`G:\Master Roadmap V2.0` / `origin/main`). Never mirrored directly to any public repository. |
| **`Public Eligible`** *(Post-Sanitization Only)* | Project overviews, architecture diagrams, sanitized code/configs with placeholders, synthetic datasets, non-sensitive test summaries, and public READMEs prepared for Phase 10. | Requires creating a separate derivative, removing all private context/metadata, passing clean `gitleaks` scans, completing the 10-point `P0-T009` Public-Release Checklist, and obtaining explicit Owner approval before publishing to the separate Public Sanitized Portfolio repository. |
| **`Never Publish`** *(Strictly Prohibited)* | Passwords, API keys, tokens, cookies, private keys, certificates with private material, `.env` files, raw credentials, real production/customer/employer data, unredacted incident evidence, and Personally Identifiable Information (PII). | **Prohibited in both Public and Private Git history.** Any accidental exposure triggers immediate credential revocation/rotation, incident documentation, corrective action, and repository history remediation. |

### 8.2 Secret Scanning Controls (`ADR-P0-SEC-001`) and Repository Hygiene
To maintain strict factual accuracy with **`ADR-P0-SEC-001`**, secret scanning controls are explicitly separated into current operational controls and planned future enhancements:

* **Current Control — Manual Execution (`Active Baseline per ADR-P0-SEC-001`):**
  * Secret scanning is executed **manually** via `gitleaks.exe` installed **outside** Git tracking at `G:\Tools\gitleaks`, with local binaries, caches, and secret-bearing patterns excluded via `.gitignore`.
  * No automated Git pre-commit hook is currently installed or claimed active in Phase 0.
  * Clean manual file-tree and Git-history scan verification (with ISO 8601-1:2019 timestamped evidence) is mandatory prior to milestone commits, Gate **G0** evidence compilation (`P0-T038`), and any Phase 10 public derivative release.
* **Future Control — Automated Git Pre-Commit Hook (`Planned Enhancement — Not Currently Active`):**
  * Implementation of an automated local Git `pre-commit` hook invoking `G:\Tools\gitleaks\gitleaks.exe` is designated as a **future hardening enhancement** (post-G0 or via a formal update to `ADR-P0-SEC-001` during `P0-T028`). It must not be cited as an active control until installed, tested, and verified with recorded evidence.

### 8.3 Project-Specific Security and Hardware Documentation Controls
1. **Hardware Profile C Reproducibility (`P1`–`P5`):** All technical lab logs, architecture records, and test cases must reflect host constraints (**32GB RAM / 4GB VRAM**), documenting active **staggered VM profiles** and noting **Nmap fallback** execution whenever OpenVAS exceeds host capacity.
2. **Project P4 — Vulnerability Management & Automation Safety Controls:** Every `P4` operational procedure, test case, and audit log (`P4-Audit-<YYYYMMDD>-<RunID>.md`) must explicitly record:
   * Approved **target allowlist** boundary;
   * **Idempotency** verification;
   * **`dry-run`** preview output captured before live execution;
   * Explicit **human approval** sign-off (with ISO 8601-1:2019 timestamp and timezone);
   * **Structured audit logging** path and integrity reference;
   * **Safe-stop** trigger thresholds; and
   * Verified **rollback / recovery** procedure and outcome.
3. **Project P5 — AI + Cybersecurity Safety Controls:** Every `P5` architecture record, Model Card, evaluation log, and RAG documentation artifact must enforce and document:
   * Alignment with **OWASP LLM Top 10** and **NIST AI RMF**;
   * **Local-only execution** via Ollama using **3B–4B parameter models** (compliant with Profile C 4GB VRAM) and a local RAG vector store;
   * Strict **read-only structured advisory outputs** — zero autonomous remediation/execution, and zero shell, tool-execution, or SIEM write permissions;
   * Complete exclusion of secrets, real production data, and PII from prompts, RAG knowledge corpora, and evaluation sets; and
   * Controlled maintenance of the **5-Category Evaluation Dataset** specification and **Model Card**.

---

## 9. Template Governance and Validation Gate (`P0-T023`–`P0-T026`)

### 9.1 Controlled Template Inventory (`03-Documentation-System/Templates/`)
All seven operational templates required under `WP-05` (`DEL-P0-006`) must conform to this standard and cover the exact acceptance criteria defined in `Backlog_v1.3.md`:

| Template ID | Filename | Task | Mandatory Structural Elements (`Backlog_v1.3.md` & ADRs) |
|---|---|---|---|
| `DOC-P0-TPL-001` | `Daily-Experiment-Log-Template.md` | `P0-T023` | ISO header, date (`YYYY-MM-DD`) and optional timezone-aware timestamps, objective, activity, result, verifiable evidence links, issues/blockers, Profile C / VM state note, and next steps. |
| `DOC-P0-TPL-002` | `Weekly-Review-Template.md` | `P0-T023` | ISO header, ISO week (`YYYY-W<WW>`), date range, weekly objectives, completed activities, measurable results, evidence links, open issues/risks, and next-week plan. |
| `DOC-P0-TPL-003` | `ADR-Template.md` | `P0-T024` | ISO header, unique `ADR-*` ID, status (`Proposed`/`Accepted`/`Temporary`/`Superseded`/`Rejected`/`Cancelled`), context, options considered, decision & rationale, consequences/reassessment conditions, index linkage to `00-Governance/Decision-Register.md`, and owner. |
| `DOC-P0-TPL-004` | `Risk-Register-Template.md` | `P0-T024` | ISO header, unique `RSK-*` ID, status, risk context/description, likelihood & impact rating, treatment/mitigation action, early warning indicator, outcome/residual status, and owner. |
| `DOC-P0-TPL-005` | `Test-Case-Template.md` | `P0-T024` | ISO header, unique `TC-*` ID, status, scope/preconditions (including Profile C / safety gates), test steps, expected vs. actual outcome, evidence link, Pass/Fail verdict, and owner/action. |
| `DOC-P0-TPL-006` | `Incident-Case-Template.md` | `P0-T025` | ISO header, unique `INC-*` ID, case documentation & scope, evidence/chain-of-custody log, chronological **ISO 8601-1:2019 timeline with timezone**, root-cause & technical analysis, containment/lessons learned, competency links, and identified gaps. |
| `DOC-P0-TPL-007` | `Post-Project-Learning-Review-Template.md` | `P0-T025` | ISO header, **all 10 mandatory headings** required by `ADR-P0-LEARNING-001`, Guided Implementation Gate verification, evidence links, technical analysis, lessons learned, verified competency updates (`ADR-P0-COMP-001`), and remaining skill/system gaps. |

### 9.2 Mandatory Common Anatomy of Every Template
Each file placed inside `03-Documentation-System/Templates/` must include:
1. **Standardized ISO Document Control Header** (per Section 6.4, separating `Submission Date`, `Effective Date`, `Author`, `Reviewer`, and `Approver`).
2. **Template Usage Instructions:** Target save location (per Section 5), canonical filename pattern (per Section 6.1), and clear markers distinguishing `[REQUIRED]` vs. `[OPTIONAL]` fields.
3. **Structured Domain Body:** Tables and checklists minimizing ambiguity and preventing prose-only omissions.
4. **Evidence & Sign-Off Footer:** Explicit verification status and links to verifiable files/commits/outputs — prohibiting unsupported completion claims.

### 9.3 Template Validation Gate (`P0-T026`)
Templates authored in `P0-T023`–`P0-T025` remain `In Review` and may not be promoted to `Approved` for post-G0 execution until **`P0-T026`** completes successfully:
* Each template (or integrated validation set) must be tested using a **non-sensitive, synthetic sample** stored in `03-Documentation-System/Samples/` with the `Sample-` filename prefix and a prominent synthetic-data banner.
* Validation samples are **strictly prohibited** from fabricating real lab metrics, false tool outputs, or unperformed project accomplishments (`Backlog_v1.3.md` `P0-T026` criterion).
* Clarity, field completeness, naming compliance, classification labeling, and cross-reference accuracy must be verified and recorded before closing `WP-05` (`DEL-P0-006`).

---

## 10. Traceability, Deferred Governance Interfaces, and Acceptance Mapping

### 10.1 Cross-Reference and Single-Source Traceability
1. **Link, Do Not Duplicate:** Controlled documents must cite upstream baselines and sibling artifacts by relative repository path and Document ID (e.g., `00-Governance/Backlog_v1.3.md` / `GOV-P0-BKL-001`) rather than duplicating mutable tables or detailed ADR bodies.
2. **Evidence-Only Competency Progression (`ADR-P0-COMP-001`):** Operational logs, test cases, incident cases, and post-project learning reviews provide auditable evidence inputs to `00-Governance/Competency-Matrix.md`. No competency level may be claimed or upgraded without a verified, linked artifact.

### 10.2 Scheduled Deferred Governance Interfaces (Out of Scope for `P0-T022`)
To respect approved Phase 0 sequencing and avoid premature baseline churn, the following controlled items are explicitly **not modified** under `P0-T022` and remain tracked to their scheduled tasks:
* **`00-Governance/Decision-Register.md` (`V1.1`):** Frozen until formal review in **`P0-T028`** (`WP-06`), including verification of all six `ADR-P0-*` decisions, reassessment conditions for temporary decision `ADR-P0-BACKUP-001`, and evaluation of any future update to `ADR-P0-SEC-001`.
* **`00-Governance/Competency-Matrix.md` (`V1.0`):** Frozen until formal review in **`P0-T030`** (`WP-07`), including reconciliation of `Target Level (2-3)` notation in `COMP-03`, `COMP-07`, and `COMP-12` (`P0-T030`/`P0-T031`).
* **`WBS_v1.3.md` vs. `Backlog_v1.3.md` Minor Dependency Reconciliation (`WP-06`/`WP-07`):** Operationally mitigated by executing `WP-05` first; formally reconciled through the Change Control Process (**`P0-T029`**) and Requirement Traceability Matrix (**`P0-T035`**).
* **Consolidated `README.md` and `P0-T005` Alignment Pass:** Unified updates to root `README.md`, `01-Phase-0-Execution/README.md`, directory `README.md` files (including `03-Documentation-System/README.md`), and historical alignment of legacy snapshot references in `Phase-0-Folder-Structure-Checklist.md` (`P0-T005`) are scheduled as a single clean pre-Gate **G0** harmonization pass.

### 10.3 P0-T022 Acceptance Criteria Mapping

| Backlog Field (`Backlog_v1.3.md`) | Verification Record |
|---|---|
| **Task ID / Work Package / Deliverable** | `P0-T022` / `WP-05` / `DEL-P0-006` (`Documentation system and templates`) |
| **Dependency** | `P0-T005` (`Done`) |
| **Task Description** | Establish the documentation system structure and the locations of registers and templates. |
| **Acceptance Criterion** | Each document type has a clear location and naming/versioning rule. |
| **Verifiable Evidence** | `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.1`) — Sections 4 (4-layer architecture & SSOT boundaries), 5 (19-type Master Registry), 6 (Naming, ID grammar, & ISO 8601-1:2019 rules), and 7 (`V<major>.<minor>` versioning, 7-state lifecycle, & archival rules). |
| **Directory Provisioning Status** | **Provisioned & Verified (`2026-11-25`):** Subdirectories `03-Documentation-System/Templates/`, `03-Documentation-System/Samples/`, and `03-Documentation-System/Archive/` created with tracked `.gitkeep` placeholders and verified via PowerShell directory listing. |
| **Final Verification State** | `Approved` — QA findings remediated and verified; signed off by `Mohammed (Owner)` to close `P0-T022` and unblock `P0-T023`–`P0-T025`. |

---

## 11. Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.2` under `CHG-P0-003` (`ACT-P0-004` / `QA-CHK-007` / `RSK-P0-005`) unifying Section 5 Row 15 `Post-Project-Learning-Review.md` canonical path and archive location with approved `P1`–`P5` charters and `DOC-P0-TPL-007` / `DOC-P0-SMP-001`, while keeping Row 16 (`DEL-P0-012`) unchanged for `ACT-P0-007` | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded externally in Wave 3 Evidence Card / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent QA audit of `DOC-P0-SYS-001 V1.2` and `CHG-P0-003` Wave 3 package (`QA-P0-WAVE3-CHG-P0-003`) | `Approved with Conditions (Verified — Deterministic Gates Satisfied)` | `2026-12-10` | `QA-P0-WAVE3-CHG-P0-003` |
| **Approver** | `Mohammed (Owner)` | Final verification and baseline sign-off (`Effective Date` activation) following isolated QA completion | `Approved` | `2026-12-10` | `Recorded externally in Wave 3 Evidence Card / P0-T038` |

---

## 12. Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-25` | `P0-T022` (`WP-05` / `DEL-P0-006`) | Engineering Process Consultant / Independent QA Audit Function | Initial ISO-aligned Documentation System Architecture (`DOC-P0-SYS-001`) authored for `P0-T022`. Independent QA review identified 4 Critical and 4 High findings prior to approval; never promoted to `Approved` (no archival copy required per `P0-T003` Rule 1.5). | Superseded pre-approval draft. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-11-25`) |
| `V1.1` | `2026-11-25` | `P0-T022` (`QA-P0-T022-V1.1`) | Engineering Process Consultant / Independent QA Audit Function *(Verified)* | Remediated all QA findings: expanded Phase 0 scope to `WP-01`–`WP-10`, `DEL-P0-001`–`DEL-P0-012`, `P0-T001`–`P0-T042`; aligned ISO 9001:2026, 27001:2022/Amd 1:2024, and 8601-1:2019; separated manual vs. planned pre-commit Gitleaks (`ADR-P0-SEC-001`); provisioned `Templates/`, `Samples/`, `Archive/`; separated dates and roles; reconciled Decision Index vs. ADRs SSOT split; added `Rejected`/`Cancelled` lifecycle states. | Established approved Phase 0 documentation system baseline (`P0-T022` closed). | `Mohammed (Owner)` / `Approved` (`2026-11-25`) |
| `V1.2` | `2026-12-10` | `CHG-P0-003` (`ACT-P0-004`, `QA-CHK-007`, `RSK-P0-005`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Approved with Conditions — QA-P0-WAVE3-CHG-P0-003)* | Reconciled Section 5 Row 15 canonical location (`02-Project-Charters/P<X>/`), archive path (`02-Project-Charters/P<X>/Archive/`), and filename (`Post-Project-Learning-Review.md`, archived as `Post-Project-Learning-Review-v<M>.<m>.md`) to match approved `P1`–`P5` charters, `DOC-P0-TPL-007`, and `DOC-P0-SMP-001`; archived `V1.1` byte-for-byte at `03-Documentation-System/Archive/Documentation-System-Architecture-v1.1.md`; upgraded Change Log schema to `GOV-P0-PRC-001` Sec. 6.4. | Closes `QA-CHK-007` path discrepancy (`RSK-P0-005` ready for post-Wave 4 review); zero change to Phase 0 scope, Row 16 (`DEL-P0-012` / `ACT-P0-007`), acceptance criteria, or Gate `G0` status. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
