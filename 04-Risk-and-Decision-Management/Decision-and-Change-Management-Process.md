# Decision and Change Management Process

## 1. Document Control and Metadata

| Field | Value |
|---|---|
| **Document ID** | `GOV-P0-PRC-001` |
| **Title** | Decision and Change Management Process |
| **Version** | `V1.1` |
| **Status** | `Approved` |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Task** | `WP-06` / `P0-T029` |
| **Deliverable** | `DEL-P0-008` — Decision register and change management process |
| **Dependency** | `P0-T028` (`Completed` — Commit `c9ed8d2`) |
| **Submission Date** | `2026-12-01` |
| **Effective Date** | `2026-12-01` |
| **Repository Path** | `04-Risk-and-Decision-Management/Decision-and-Change-Management-Process.md` |
| **Archive Path** | `04-Risk-and-Decision-Management/Archive/` |
| **Supersedes** | `GOV-P0-PRC-001 V1.0` *(Unapproved `In Review` submission; superseded prior to baseline approval — no `Archive/` copy required per `DOC-P0-SYS-001` Sec. 7.3.1)* |
| **Baseline References** | `Backlog_v1.4.md` (`GOV-P0-BKL-001`, `V1.4`); `WBS_v1.3.md` (`GOV-P0-WBS-001`, `V1.3`); `Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.1`); `Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`); `Decision-Register.md` (`REG-P0-DEC-001`, `V1.2`); `ADR-Template.md` (`DOC-P0-TPL-003`, `V1.1`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37); `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Purpose, Scope, and Governance Boundaries

### 2.1 Purpose
This process establishes the mandatory, auditable workflow for **proposing, reviewing, approving, modifying, reassessing, and closing** governance and technical decisions, and for controlling all **minor, major, and emergency changes** across **Master Roadmap V2.0 (Roadmap 365 — Cyber Defense + AI Engineering)**.

It operationalizes `Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`) and `Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.1`) so that every controlled change produces an immutable, reviewable record documenting its **date, reason, impact, approval, and updated version** without silent overwrites or Single Source of Truth (`SSOT`) duplication.

### 2.2 Scope and Authorized Program Identifiers
This process applies to all controlled baselines, registers, project charters, templates, detailed Architecture Decision Records (`ADRs`), and governance artifacts inside the private repository (`G:\Master Roadmap V2.0` | `origin/main`), across:
* **Phase 0 Governance & Planning (`P0`):** `WP-01`–`WP-10`, `DEL-P0-001`–`DEL-P0-012`, `P0-T001`–`P0-T042`.
* **Official Technical Projects (Post-Gate `G0` Only):** `P1`, `P2`, `P3`, `P4`, `P5`, and `FLG` (`Flagship`).
* **Prohibited Identifiers:** Deprecated legacy identifiers (`P7`, `P9`) are strictly prohibited in all Decision IDs, Change IDs, filenames, headers, and change records.

### 2.3 Phase 0 Boundary and Task Scope Safeguards
1. **No Pre-G0 Technical Execution:** Approving this process or recording a decision does **not** authorize technical lab builds, VM provisioning, tool deployment, or execution of Projects `P1`–`P5` prior to formal Gate `G0` approval (`P0-T040: Approved`) and `WP-10` closure.
2. **Prospective Application (No Retroactive Baseline Churn):** The standardized Change Record (`CHG-*`) and enhanced Change Log schemas defined in Section 6 apply **prospectively** to all new changes enacted after this process is approved. Existing approved baselines (including `Decision-Register.md V1.2`) are not modified retroactively solely to reformat historical entries.
3. **Out-of-Scope Baselines (`P0-T029` Boundary):** Executing `P0-T029` does **not** modify `Backlog_v1.4.md`, `WBS_v1.3.md`, `Decision-Register.md` (`V1.2`), `Risk-Register.md` (`V1.1`), or any approved template (`DOC-P0-TPL-*`). Backlog/WBS status updates remain deferred to formal `WP-06` closure, and any future cross-baseline reconciliation (including the deferred `WBS`/`Backlog` dependency alignment noted in `DOC-P0-SYS-001` Section 10.2) shall be executed through the formal Change Request workflow defined in Section 6.

---

## 3. Normative References and Governance Roles

### 3.1 Normative Internal References
1. `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`) — Authoritative rules for `V<major>.<minor>` numbering, change-record fields, 7-step change procedure, approval rules, and exception governance.
2. `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.1`, `Approved`) — Authoritative repository taxonomy, ID grammar (`ADR-*`, `CHG-*`), 7-state document lifecycle, `Archive/` immutability, and SSOT boundaries.
3. `00-Governance/Decision-Register.md` (`REG-P0-DEC-001`, `V1.2`, `Approved`) — Master Decision Index and authoritative SSOT for active Phase 0 decisions.
4. `03-Documentation-System/Templates/ADR-Template.md` (`DOC-P0-TPL-003`, `V1.1`, `Approved`) — Controlled template for detailed individual ADR records (`Sections 3–11`).
5. `04-Risk-and-Decision-Management/Risk-Register.md` (`RSK-REG-P0-001`, `V1.1`, `Approved`) — Active `ISO 31000:2018` Risk Register linked to decision reassessment triggers and risk-impact evaluations.
6. `01-Phase-0-Execution/Phase-0-Private-vs-Public-Policy.md` (`P0-T009`) — Information classification policy (`Private` default) and public-sanitization boundary.

### 3.2 Governance Roles, Accountability, and Practical Reviewer Independence
Aligned with `DOC-P0-SYS-001` Section 2.4 and `ISO 9001:2026` Clause 7.5, decision and change authority is partitioned across three distinct roles:

| Role | Designated Party | Responsibilities | Authority Limits |
|---|---|---|---|
| **Proposer / Author** | `Mohammed (Owner)` *(with AI-Assisted Execution Drafting)* | Drafts ADR proposals (`DOC-P0-TPL-003`), Change Requests (`CHG-*`), impact analyses, and updated document revisions; runs pre-commit encoding, whitespace, and dual-scope manual `gitleaks` checks. | Cannot approve baselines, conduct the independent QA sign-off for the same artifact, or overwrite an `Approved` file silently. |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Evaluates `In Review` artifacts objectively against acceptance criteria, ISO controls, SSOT boundaries, risk/dependency impacts, and `Profile C` constraints; logs findings and verifies remediation. | Verification and audit authority only; cannot unilaterally approve baselines, modify files directly, or grant exceptions. |
| **Owner / Approver** | `Mohammed (Owner)` | Holds sole authority to issue formal decisions (`Approved`, `Approved with Conditions`, `Approved — Temporary`, `Approved — Phased Implementation`, `Rejected`, `Deferred`, `Cancelled`), authorize exceptions (`Section 8.1`), and activate `Effective Date`. | Must record explicit rationale, date, and approval evidence; cannot waive mandatory Gate `G0` criteria or unresolved `Critical (16–25)` risks. |

#### Practical Enforcement of Reviewer Independence (Solo AI-Assisted Program)
Because **Master Roadmap V2.0** is an owner-operated program supported by AI tooling, reviewer independence is enforced through four concrete operational controls to prevent Author/Reviewer conflict of interest:
1. **Strict Session & Context Isolation:** The **Independent QA Audit Function** must never execute inside the same drafting session, prompt thread, or authoring workspace that produced the candidate artifact. Audits must be conducted in an isolated critique session/platform initialized strictly with authoritative approved baselines and the submitted `In Review` artifact (without drafting rationalizations).
2. **Evidence-Based Deterministic Checks:** Every review must incorporate deterministic local verification outputs (PowerShell UTF-8/BOM/`U+FFFD` checks, `git diff --cached --check`, prohibited-token scans, and dual-scope `gitleaks` logs) so audit conclusions rely on objective artifacts rather than subjective assertion.
3. **Mandatory Findings & Remediation Trail:** All QA findings (Critical, High, or Clarifying Observations) must be resolved in a newly incremented `In Review` revision (e.g., `V1.0` -> `V1.1`) or formally dispositioned with written rationale before the Owner exercises the `Approver` role.
4. **Role-Separation Disclosure:** Where `Mohammed (Owner)` performs `Owner Review` on minor clerical updates (`Tier 1`) without an isolated QA pass, the Review table must explicitly record `Owner Review (Tier 1 Clerical Check)` rather than claiming `Independent QA Audit Function`. All `Tier 2 (Major)`, `Tier 3 (Emergency)`, new baseline documents, and Gate `G0` artifacts require an isolated QA audit pass prior to approval.

---

## 4. SSOT Architecture for Decisions and Changes

To prevent content drift and conflicting records across directories (`DOC-P0-SYS-001`, Section 4.3), the following Single Source of Truth (`SSOT`) boundaries are mandatory:

1. **Master Decision Index (`00-Governance/Decision-Register.md` — `REG-P0-DEC-001`):**
   * Serves as the **sole authoritative summary index** of all program decisions, maintaining each decision's unique `ADR-*` ID, topic, current status, effective summary, reassessment condition pointer, and link to its detailed record.
   * For existing Phase 0 decisions (`V1.2`), `00-Governance/Decision-Register.md` remains the authoritative SSOT. Their substantive text, rationales, and implications **must never be duplicated** inside this process document or other governance files; downstream documents shall reference them strictly by `ADR-*` ID and repository path.
2. **Detailed Individual ADRs (`04-Risk-and-Decision-Management/ADRs/`):**
   * Serves as the authoritative repository for **new detailed individual ADR files** (`ADR-<Scope>-<NNN>-<Short-Title>.md`) instantiated from `DOC-P0-TPL-003` (`Sections 3–11`).
   * The `ADRs/` subdirectory is provisioned on demand when the first detailed individual ADR is authored (it is not pre-created during `P0-T029`, and the six existing Phase 0 decisions in `REG-P0-DEC-001 V1.2` are not migrated without a separate approved `Tier 2` Change Request).
   * **One-to-One Index Rule:** Every detailed ADR promoted to `Approved` in `04-Risk-and-Decision-Management/ADRs/` must be indexed by exactly one summary row in `00-Governance/Decision-Register.md` without duplicating the full ADR narrative.
3. **Separation of Decision Approval vs. Control Verification Evidence:**
   * Approving a decision or change establishes **authorized intent and governance commitment**; it does **not** certify that downstream technical controls have been implemented, tested, or verified (`Decision-Register.md`, Sections 4–5).
   * Implementation and verification proof (test cases, scan outputs, restoration tests, commit hashes) must be recorded separately in execution evidence logs, package evidence cards, and the Phase 0 Evidence Index (`P0-T038`).
4. **Template Immutability Rule:**
   * Operational records created from `DOC-P0-TPL-003` (`ADR-Template.md`) must never alter the master template file itself. Any proposed improvement or vocabulary alignment to an approved template must be raised as a separate controlled `Tier 2` Change Request (`CHG-*`).

---

## 5. End-to-End Decision Lifecycle

Every significant architectural, security, tooling, governance, or operational decision follows a deterministic **five-stage lifecycle** from initiation through permanent closure.

### 5.1 Stage 1 — Proposal (`Proposed` / `Draft`)
1. **Trigger Conditions:** Initiated whenever a choice materially affects scope, architecture, repository/security controls, hardware allocation (`Profile C`: `32 GB RAM / 4 GB VRAM`, `600 GB SSD`), risk posture (`RSK-*`), competency validation, or cross-project interfaces (`P1`–`P5`, `FLG`).
2. **Permanent ID Allocation (`P0-T003` Rule 1.6):**
   * Inspect `00-Governance/Decision-Register.md` to confirm uniqueness and allocate a permanent, non-reusable identifier conforming to `ADR-<Scope>-<NNN>` (or `ADR-<Scope>-<TOPIC>-<NNN>` for Phase 0 domain topics) using authorized scope tokens only (`P0`, `P1`–`P5`, `FLG`).
   * Once assigned, an `ADR-*` ID is permanently bound to that proposal and is **never reused**, even if `Rejected` or `Cancelled`.
3. **Drafting via Controlled Template (`DOC-P0-TPL-003`):**
   * Copy `Sections 3–11` of `03-Documentation-System/Templates/ADR-Template.md` (`V1.1`) into `04-Risk-and-Decision-Management/ADRs/ADR-<Scope>-<NNN>-<Short-Title>.md` (ASCII `Title-Kebab-Case`).
   * Complete all `[REQUIRED]` sections factually: Control Metadata (`Section 3`), Context & Problem Statement (`Section 4`), at least two realistic Options Considered (`Section 5`), Selected Decision & Rationale (`Section 6`), Expected Outcome & Consequences including linked `RSK-*` IDs (`Section 7`), Reassessment Conditions & Sunset Criteria (`Section 8`, mandatory for temporary/phased decisions), Implementation Actions & Ownership (`Section 9`), Security Check (`Section 10`), and Instance Change Log (`Section 11`).
   * Set initial states to `Document Lifecycle Status: Draft`, `Decision Status: Proposed`, `Version: V1.0`, `Effective Date: Pending Approval`, and `Classification: Private`.

### 5.2 Stage 2 — Review (`In Review`)
1. **Submission Gate:** Once all `[REQUIRED]` sections are complete and pre-submission encoding, whitespace, and manual `gitleaks` checks pass (`Section 7.3`), the Author sets `Submission Date` (`YYYY-MM-DD`) and transitions `Document Lifecycle Status` to `In Review` (keeping `Decision Status: Proposed`).
2. **Mandatory Review Criteria:** The Independent QA Reviewer evaluates the proposal across six dimensions:
   * **Baseline & Scope Alignment:** No conflict with approved `WBS`, `Backlog`, `P1`–`P5` Charters, or Phase 0 / Gate `G0` boundaries; zero prohibited tokens (`P7`/`P9`).
   * **Alternatives & Rationale Quality:** Options considered are realistic, trade-offs are transparent, and the selected rationale addresses documented drivers without unverified claims.
   * **Risk & Hardware Feasibility:** Impact on `Risk-Register.md` (`RSK-*`) is explicitly assessed (no reduction of `Current Residual Risk` based on unverified future plans), and technical implications fit `Profile C`.
   * **Security & Classification Compliance:** Default `Private` classification (`P0-T009`), zero secrets/credentials/PII, and alignment with active manual `gitleaks` controls (`ADR-P0-SEC-001`).
   * **Reassessment Clarity:** Temporary or phased decisions define explicit, testable trigger conditions and milestone thresholds (`Section 8`).
   * **Traceability:** Affected documents, tasks, deliverables, and ownership actions (`Section 9`) are accurately mapped.
3. **Review Outcomes:**
   * **Verified (No Blocking Findings):** Forwarded to `Mohammed (Owner)` for formal approval decision.
   * **Rework Required:** Returned to `Draft` with logged findings; remediated draft increments minor version (`V1.0` -> `V1.1` prior to first approval, tracked in Change Log without requiring `Archive/` until an `Approved` baseline exists).

### 5.3 Stage 3 — Approval (`Approved` / Qualified Approvals / Non-Approval)
1. **Explicit Owner Sign-Off (`P0-T003` Rule 1.7):** Committing or pushing an ADR file does **not** constitute approval. Approval occurs only when `Mohammed (Owner)` records an explicit verdict, `Effective Date` (`YYYY-MM-DD`), and `ISO 8601-1:2019` sign-off reference.
2. **Authorized Decision Verdicts:**
   * **`Approved` (`Accepted` in `DOC-P0-TPL-003`):** Fully authorized binding decision.
   * **`Approved — Temporary` (`Temporary` in `DOC-P0-TPL-003`):** Time-bound or milestone-bound interim decision requiring active monitoring of `Section 8` sunset/reassessment triggers.
   * **`Approved — Phased Implementation`:** Authorized decision whose controls deploy across defined sequential phases, where each phase's implementation remains separately verified by evidence.
   * **`Approved with Conditions`:** Authorized subject to mandatory corrective actions or preconditions tracked to completion with target dates.
   * **`Deferred`:** Decision postponed pending external dependency, milestone, or missing data; does not authorize implementation and requires a documented revisit trigger.
   * **`Rejected`:** Formally declined; retained read-only with rejection rationale and corrective requirements (ID permanently retired if not reworked into a new version).
3. **Master Index Synchronization (`SSOT`):** Upon approval of any new detailed ADR, `00-Governance/Decision-Register.md` is updated through controlled versioning (archiving the prior approved register version to `00-Governance/Archive/` first) to add exactly one summary row referencing the new `ADR-*` ID, status, and file path, and the ADR's `Master Index Reference` field is marked `Synced`.

### 5.4 Stage 4 — Modification, Reassessment, and Superseding
Approved decisions are **immutable baselines**; silent in-place editing is strictly prohibited (`P0-T003` Rule 1.5). Every post-approval modification follows one of two controlled paths:

1. **Controlled Minor Revision (`Tier 1` — `V1.x` -> `V1.(x+1)`):**
   * **Trigger:** Metadata standardization, wording/rationale clarification, or cross-reference reconciliation that does **not** alter the core approved decision, status, acceptance criteria, security posture, or architectural direction.
   * **Procedure:** Archive the prior approved version in `Archive/` with `-v<M>.<m>.md` suffix -> apply update -> increment minor version -> record a mandatory in-document Change Log entry (`Section 6.4` — no standalone `CHG-*` required) -> obtain Owner approval -> synchronize `Decision-Register.md` if summary metadata changed.
2. **Material Modification or Reassessment Trigger (`Tier 2 Major` or Superseding ADR):**
   * **Trigger:** A reassessment/sunset condition fires, a `High`/`Critical` risk invalidates assumptions, security posture or acceptance criteria change, or the core decision itself changes.
   * **Option A — Major Revision (`V1.x` -> `V2.0`):** Permitted when refining conditions, phases, or operating controls of the **same** foundational decision under a formal `CHG-<Scope>-<NNN>` record, following prior archival of `V1.x` in `Archive/`, isolated QA review, and full Owner re-approval.
   * **Option B — Superseding Decision (`Superseded` -> New `ADR-*` ID):** Mandatory when reversing or replacing the core architectural/governance choice. Author a **new** ADR with a new unique `ADR-*` ID referencing `Supersedes: <Old-ADR-ID>`; upon approval of the new ADR, update the old ADR to `Document Lifecycle Status: Superseded` / `Decision Status: Superseded` with `Superseded By: <New-ADR-ID>`, archive the superseded baseline to `Archive/`, and update `00-Governance/Decision-Register.md` to reflect both records cleanly.

### 5.5 Stage 5 — Closure and Permanent Retirement
A decision exits active lifecycle governance only when one of the following **terminal closure conditions** is formally verified and recorded by the Owner:

1. **Closed (Fulfilled / Sunset Completed):** Applicable when a finite or temporary decision has completed all `Section 9` implementation actions, passed independent evidence verification (linked in execution evidence / `P0-T038`), or cleanly transitioned to a permanent superseding decision with zero open conditions or unresolved `RSK-*` dependencies.
2. **Superseded -> Archived:** Replaced by a newly approved superseding ADR; retained read-only inside `Archive/` with bidirectional `Supersedes` / `Superseded By` traceability.
3. **Rejected (Terminal) / Cancelled:** Permanently declined or retired without replacement due to scope change or obsolescence; header clearly marks `Rejected` or `Cancelled` with date, reason, and Owner sign-off, and the file is retained read-only (or moved to `Archive/`).
4. **Closure Verification Gate:** Before marking any decision `Closed` or retiring an active temporary decision, verify: (a) all `Section 9` actions are `Verified` or formally transferred via `CHG-*`; (b) linked `Risk-Register.md` entries reflect verified residual status; (c) `00-Governance/Decision-Register.md` reflects the terminal status; and (d) the `ADR-*` ID is permanently retired and non-reusable.

### 5.6 Unified Status Vocabulary, Crosswalk, and Transition Matrix
To harmonize status labels across `DOC-P0-SYS-001`, `DOC-P0-TPL-003`, `Decision-Register.md`, and `P0-T003` without altering existing approved templates, the following crosswalk is binding:

| Lifecycle Stage | Document Lifecycle Status (`DOC-P0-SYS-001` & `DOC-P0-TPL-003`) | Canonical Decision Status (`Decision-Register.md` / Operational) | `DOC-P0-TPL-003` (`ADR-Template`) Equivalent | Change Decision (`P0-T003` Sec. 2) | Permitted Next States |
|---|---|---|---|---|---|
| **1. Proposal** | `Draft` | `Proposed` | `Proposed` | *(Submitted CR)* | `In Review`, `Cancelled` |
| **2. Review** | `In Review` | `Proposed` *(Under Review)* | `Proposed` | *(Under Review)* | `Approved` *(or qualified)*, `Draft` *(rework)*, `Deferred`, `Rejected`, `Cancelled` |
| **3. Approval (Standard)** | `Approved` | `Approved` | `Accepted` *(operational synonym for `Approved`)* | `Approved` | Minor Revision (`V1.x+1`), Major Revision (`V2.0`), `Superseded`, `Closed` |
| **3. Approval (Qualified)** | `Approved` | `Approved — Temporary` / `Approved — Phased Implementation` / `Approved with Conditions` | `Temporary` *(qualify phased/conditional details in Sec. 6 & Sec. 8)* | `Approved with Conditions` | Reassessment -> `Approved` (permanent), Major Revision, `Superseded`, `Closed` |
| **3. Non-Approval (Defer)** | `Draft` or `In Review` *(Parked)* | `Deferred` | `Proposed` *(with Deferred note in Change Log)* | `Deferred` | Re-open to `In Review`, or `Cancelled` |
| **4. Superseding** | `Superseded` -> `Archived` | `Superseded` | `Superseded` | `Approved` *(via superseding `CHG-*`)* | `Archived` *(Terminal — read-only)* |
| **5. Closure / Retirement** | `Approved` *(Finalized)* or `Archived` | `Closed` | `Accepted` *(marked Closed in Sec. 9/11 & Register)* or `Superseded` | *(CR Closed)* | `Archived` *(Terminal — ID retired)* |
| **5. Terminal Rejection** | `Rejected` | `Rejected` | `Rejected` | `Rejected` | Rework as incremented draft, or `Cancelled` *(Terminal)* |
| **5. Terminal Cancellation** | `Cancelled` | `Cancelled` | `Cancelled` | `Rejected` / `Cancelled` | Terminal *(ID permanently retired)* |

---

## 6. Change Management Process and Mandatory Change Record Standard

### 6.1 Change Classification Tiers and Mandatory Escalation Boundaries

| Change Tier | Definition & Permitted Scope | Version Impact | Required Change Documentation | Required Review & Approval |
|---|---|---|---|---|
| **Tier 1 — Minor Change (`Minor`)** | Strictly editorial, typographical, formatting, metadata standardization, broken-link fixes, or non-substantive wording clarifications that preserve **100%** of approved scope, acceptance criteria, security controls, risk ratings, and architectural intent (`P0-T003` Rule 1.4). | `V<M>.<m>` -> `V<M>.<m+1>` | **No standalone `CHG-*` record required.** Mandatory in-document `Change Log` row (`Section 6.4`) documenting **Date, Reason, Impact, Approval, and Updated Version**, plus archival of prior approved version in `Archive/`. | `Owner Review (Tier 1 Clerical Check)` or Isolated QA + `Mohammed (Owner)` approval |
| **Tier 2 — Major Change (`Major`)** | Any material change to scope, WBS/Backlog structure, project charters, architecture, decision outcomes, acceptance criteria, security posture, risk acceptance, exceptions, approved templates, Gate `G0` criteria, or cross-baseline dependencies (`P0-T003` Rule 1.3). | `V<M>.<m>` -> `V<M+1>.0` *(or new superseding `ADR-*`)* | **Mandatory standalone Change Request Record (`CHG-<Scope>-<NNN>`)** (`Section 6.3`) + in-document `Change Log` row (`Section 6.4`) in every affected artifact + archival of all prior approved versions in `Archive/`. | Full 6-dimension Impact Assessment + Isolated QA Audit + `Mohammed (Owner)` approval |
| **Tier 3 — Emergency Security Change (`Emergency`)** | Time-critical response to an active security incident: exposed credential/secret, PII leak, compromised key, or unauthorized public exposure (`P0-T009`, `ADR-P0-SEC-001`). Strictly split into **Phase A (Immediate Containment)** and **Phase B (Retroactive Baseline & Governance Closure)**. | Per resulting baseline impact (`Minor` or `Major`) | **Phase A:** Immediate containment log (timestamps, revoked assets). **Phase B (within `24 hours`):** Mandatory retroactive `CHG-<Scope>-<NNN>` + Incident/Remediation evidence + in-document `Change Log` updates + clean dual-scope `gitleaks` scans. | **Phase A:** Immediate Owner action (no pre-approval delay). **Phase B:** Mandatory Isolated QA Audit + formal retroactive Owner approval |

#### Mandatory Auto-Escalation Boundary Rule (`Minor` vs. `Major`)
Regardless of how small the textual edit appears (even a single word, number, or table cell), a change **cannot** be classified as `Tier 1 (Minor)` and **must automatically escalate to `Tier 2 (Major)`** with a formal `CHG-<Scope>-<NNN>` record if it touches **any** of the following:
1. **Acceptance Criteria or Gate Criteria:** Adding, removing, relaxing, or reinterpreting any task acceptance criterion, deliverable exit criterion, or Gate `G0` condition.
2. **Security Posture or Information Classification:** Modifying `P0-T009` classification labels (`Private` / `Public Eligible` / `Never Publish`), `.gitignore` secret exclusions, `ADR-P0-SEC-001` scanning rules, `P4` automation safety gates, or `P5` read-only AI boundaries.
3. **Risk Ratings or Dispositions:** Changing `Likelihood`, `Impact`, `Current Residual Risk`, or `Accepted` disposition in `Risk-Register.md` (`RSK-REG-P0-001`).
4. **Scope, Deliverables, or Dependencies:** Altering `WBS`, `Backlog` task scope/dependencies, `P1`–`P5` Charter boundaries, or `Profile C` hardware commitments.
5. **Approved Decisions or Master Templates:** Changing the substantive decision/status of an approved `ADR-*` or altering the schema/fields of an approved master template (`DOC-P0-TPL-*`).

> **Rule of Thumb:** Whenever doubt exists between `Tier 1 (Minor)` and `Tier 2 (Major)`, default to **`Tier 2 (Major)`**.

### 6.2 Mandatory Change Execution Procedures

#### A. Standard Seven-Step Change Procedure (`P0-T003`, Section 2 — Mandatory for `Tier 2`; Streamlined Steps 1, 4–7 for `Tier 1`)
1. **Propose and Allocate ID:** For `Tier 2` (and `Tier 3 Phase B`), allocate a unique `CHG-<Scope>-<NNN>` ID via the Centralized Allocation Check (`Section 6.2.C`), recording date (`YYYY-MM-DD`), requester, owner, affected artifacts/IDs, and **reason**. *(For `Tier 1 Minor`, skip standalone `CHG-*` allocation and record directly in the artifact's `Change Log` using `Minor (<Task/Context>)` in the Reference column.)*
2. **Assess Multi-Dimensional Impact:** Document concrete **impact** across all six dimensions: (1) Scope & Governance (`Master Roadmap`, `WBS`, `Backlog`, `P1`–`P5` Charters); (2) Dependencies & Sequencing (`WP-*`, `P0-T*`, `DEL-*`); (3) Acceptance Criteria & `RTM`; (4) Verification Evidence (`P0-T038`); (5) Security, Confidentiality & Classification (`P0-T009`, `ADR-P0-SEC-001`); and (6) Downstream Documents, Risks (`RSK-*`), & `Profile C`.
3. **Formulate Proposed Decision & Corrective Actions:** Specify the target version increment (`V<M>.<m>`), archival targets, and any required preconditions or corrective actions.
4. **Obtain Formal Review and Approval Before Applying Material Changes:** Submit as `In Review`. No `Tier 2` change may be promoted to an active baseline until Isolated QA Audit completes and `Mohammed (Owner)` records an explicit verdict (`Approved`, `Approved with Conditions`, `Rejected`, or `Deferred`) with approval date.
5. **Archive Prior Baseline and Apply Controlled Update:** Archive the prior `Approved` file in the local `Archive/` folder (`<Name>-v<M>.<m>.md` or `git mv` for version-suffixed baselines), apply the approved edits, increment version (`V<M>.<m>`), and append the mandatory 5-field `Change Log` entry (`Section 6.4`).
6. **Verify Consistency, Security Gates, and Linked Evidence:** Confirm ID consistency, `UTF-8` (no BOM), zero `U+FFFD`, `git diff --cached --check` (`0` errors), and dual-scope manual `gitleaks` scans (`Section 7.3`), then commit and push cleanly via `git push origin main`.
7. **Close the Change Record:** Mark `CHG-<Scope>-<NNN>` as `Closed` **only after** updated version, archival path, verification evidence, and external commit/evidence references (`P0-T038`) are recorded.

#### B. Two-Phase Emergency Security Change Protocol (`Tier 3`)
Emergency security incidents strictly separate **immediate containment** from **controlled baseline updates** so neither security speed nor governance integrity is compromised:
* **Phase A — Immediate Security Containment (Immediate / Zero Approval Delay):**
  1. Revoke or rotate any exposed credential, token, or key immediately (`ADR-P0-SEC-001` — removing a file alone never invalidates an exposed secret).
  2. Isolate or halt the source of exposure (e.g., disable compromised key, quarantine sensitive output, stop accidental public push).
  3. Record an `ISO 8601-1:2019` timestamped containment log (`YYYY-MM-DDTHH:MM:SS+03:00`) capturing what was exposed, exact containment actions, and whether Git-history remediation is required. **Do not perform uncontrolled ad-hoc baseline rewrites during Phase A.**
* **Phase B — Controlled Baseline Remediation & Retroactive Approval (Within `24 Hours`):**
  1. Allocate a formal `CHG-<Scope>-<NNN>` record (`Tier 3 — Emergency`) documenting root cause, containment actions taken in Phase A, affected baselines/commits, security impact, and any required baseline or `.gitignore`/policy updates.
  2. Apply required repository/document remediations under normal version control (`Archive/` preservation, version increment, and `Change Log` entry).
  3. Execute dual-scope manual `gitleaks` verification (`--no-git` and `--log-opts="--no-textconv"`) confirming `no leaks found` (`Exit Code: 0`).
  4. Submit the `CHG-*` record, containment log, remediated baselines, and scan outputs to the **Independent QA Audit Function** for retroactive verification, followed by formal retroactive `Mohammed (Owner)` sign-off to close the `CHG-*` record.

#### C. Centralized `CHG-*` ID Allocation and Rejection / Resubmission Rules
To guarantee global uniqueness and auditability without creating premature empty registries during Phase 0:
1. **Single Authoritative Allocation Rule:** `CHG-<Scope>-<NNN>` IDs are assigned sequentially per authorized scope (`P0`, `P1`–`P5`, `FLG`) starting at `001` (e.g., `CHG-P0-001`, `CHG-P0-002`).
2. **Pre-Allocation Uniqueness Check:** Before assigning any new `CHG-<Scope>-<NNN>` ID, the Author must verify the highest existing sequence number across three authoritative sources: (a) repository search across `04-Risk-and-Decision-Management/` and `05-Evidence-and-Quality/`; (b) Git commit history (`git log --all --grep="CHG-<Scope>-"`); and (c) active Work Package Evidence Cards / the Phase 0 Evidence Index (`P0-T038`). Once `P0-T038` is active, it serves as the centralized master index tracking every issued `CHG-*` ID and its terminal state.
3. **Permanent Retirement of Rejected or Cancelled IDs (`P0-T003` Rule 1.6):** If a Change Request (`CHG-P0-003`) is `Rejected` or `Cancelled`, its ID is **permanently retired** and recorded with its rejection rationale and date. It must **never** be reused or overwritten.
4. **Resubmission Rule:** If a rejected or deferred proposal is materially revised and resubmitted later, it must receive the **next unused sequential ID** (e.g., `CHG-P0-004`) and explicitly populate the `Prior Related / Rejected CHG ID` field (`CHG-P0-003`) explaining how prior rejection grounds were resolved. *(Minor pre-decision clarifications requested during `In Review` before a formal `Rejected` verdict keep the same `CHG-*` ID until a formal decision is issued.)*

### 6.3 Mandatory Formal Change Record Schema (`CHG-<Scope>-<NNN>`)
Required for every `Tier 2 (Major)` and `Tier 3 (Emergency)` change — enforcing all `P0-T003` Section 2 fields and all five literal `P0-T029` acceptance fields (**Date, Reason, Impact, Approval, Updated Version**):

| Change Record Field | Requirement & Format |
|---|---|
| **Change ID** `[REQUIRED]` | Permanent non-reusable ID: `CHG-<Scope>-<NNN>` allocated via `Section 6.2.C`. |
| **Change Tier** `[REQUIRED]` | `Tier 2 (Major)` / `Tier 3 (Emergency)`. |
| **Change Date** `[REQUIRED]` | Proposal / incident date in `ISO 8601-1:2019` (`YYYY-MM-DD`; include timestamp `+03:00` for `Tier 3`). |
| **Prior Related / Rejected CHG ID** `[OPTIONAL / REQUIRED on resubmission]` | Reference to superseded/rejected `CHG-*` ID (e.g., `Resubmission of CHG-P0-003`) or `None`. |
| **Requester & Responsible Owner** `[REQUIRED]` | Named requester and accountable owner (`Mohammed (Owner)`). |
| **Affected Artifacts & IDs** `[REQUIRED]` | Exact repository paths, Document IDs, current versions, and affected `WP-*`, `Task-ID`, `DEL-*`, `ADR-*`, or `RSK-*` IDs. |
| **Reason & Change Description** `[REQUIRED]` | Root driver and concise factual statement of what is changing and why (include Phase A containment summary for `Tier 3`). |
| **Impact Assessment** `[REQUIRED]` | Explicit evaluation across all 6 dimensions: (1) Scope, (2) Dependencies, (3) Acceptance Criteria, (4) Evidence, (5) Confidentiality/Security (`P0-T009`), and (6) Downstream Documents / Risks / `Profile C`. |
| **Approval Decision** `[REQUIRED]` | Exclusive verdict: `Approved` / `Approved with Conditions` / `Rejected` / `Deferred`. |
| **Reviewer & Approver Sign-Off** `[REQUIRED]` | Separate Isolated QA Reviewer verification status, Approver (`Mohammed (Owner)`), decision date (`YYYY-MM-DD`), and any mandatory conditions. |
| **Updated Version(s)** `[REQUIRED]` | Exact promoted version number(s) in `V<major>.<minor>` format (e.g., `V1.1` -> `V2.0`), or `Unchanged (Rejected/Deferred)`. |
| **Archive Reference** `[REQUIRED if prior baseline existed]` | Relative path to archived prior approved snapshot in `Archive/`. |
| **Implementation Evidence & Commit Reference** `[REQUIRED for Closure]` | Verification outputs (encoding, `gitleaks` scan timestamps) and external Commit SHA / Evidence Index ID (`P0-T038`) recorded without cryptographic circularity (`Section 7.4`). |
| **Change Record Status** `[REQUIRED]` | `Open` -> `In Review` -> `Approved (Pending Implementation)` -> `Closed` (or terminal `Rejected` / `Deferred` / `Cancelled`). |

### 6.4 Standardized In-Document Change Log Schema (`P0-T029` Acceptance Standard)
Every controlled revision (`Tier 1 Minor`, `Tier 2 Major`, and `Tier 3 Emergency`) must append a row to the modified document's **Change Log** table capturing all five mandatory `P0-T029` fields (**Date, Reason, Impact, Approval, Updated Version**). For `Tier 1 (Minor)` changes, this Change Log entry — paired with prior baseline archival when applicable — constitutes the complete required change record (no standalone `CHG-*` file is needed):

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V<M>.<m>` | `YYYY-MM-DD` | `CHG-<Scope>-<NNN>` *(Tier 2/3)* or `Minor (<Task/Context>)` *(Tier 1)* | `Author` / `Reviewer` | Concise reason and specific modifications applied. | Scope, acceptance, dependency, risk, security, and downstream impact (or `None — Tier 1 clerical/metadata only`). | `Mohammed (Owner)` / `Approved` (`YYYY-MM-DD`) |

---

## 7. Versioning, Archival Immutability, and Repository Security Gates

### 7.1 Versioning Rules (`P0-T003`, Section 1 & `DOC-P0-SYS-001`, Section 7.1)
1. Use `V<major>.<minor>` exclusively for all controlled baselines (`V1.0`, `V1.1`, `V2.0`).
2. Initial submission for review is `V1.0` (`Status: In Review`, `Effective Date: Pending Approval`). Pre-approval QA remediation iterations increment the minor version (`V1.0` -> `V1.1`) tracked via Git history and Change Log without requiring an `Archive/` copy until an `Approved` baseline exists.
3. Increment `<minor>` for approved `Tier 1` clarifications, defect fixes, metadata standardizations, or cross-reference reconciliations preserving approved scope and intent.
4. Increment `<major>` (`V2.0`) for approved `Tier 2` changes to scope, architecture, governance boundaries, acceptance criteria, or substantive decision outcomes.

### 7.2 Archival Immutability Protocol
Before promoting any revised version of an already-`Approved` baseline:
1. Preserve the exact prior approved file inside the directory's local `Archive/` subfolder (`00-Governance/Archive/`, `02-Project-Charters/P<X>/Archive/`, `03-Documentation-System/Archive/`, `04-Risk-and-Decision-Management/Archive/`, or `05-Evidence-and-Quality/Archive/`).
2. For canonical active filenames (e.g., `Decision-Register.md`, `Decision-and-Change-Management-Process.md`, `Risk-Register.md`, `ADR-*.md`), archive the superseded baseline using `<Canonical-Name>-v<M>.<m>.md`.
3. For version-suffixed baselines (`Backlog_v<M>.<m>.md`, `WBS_v<M>.<m>.md`), relocate the prior baseline using `git mv` into `00-Governance/Archive/`.
4. Archived files are permanently **read-only** historical records and must never be edited or cited as active baselines.

### 7.3 Pre-Commit Encoding, Hygiene, and Manual Secret-Scanning Gates
Every decision record, change request, or baseline promotion must pass all four technical gates **before** `git commit`:
1. **Encoding & Integrity:** Strictly `UTF-8` **without BOM**, verified free of replacement characters (`U+FFFD`).
2. **Whitespace Hygiene:** `git diff --cached --check` (run after `git add` so newly created files are inspected) returns zero errors (`Exit Code: 0`).
3. **Dual-Scope Manual Secret Scanning (`ADR-P0-SEC-001`):** Execute manual `gitleaks` (`v8.30.1`, installed outside repository tracking at `G:\Tools\gitleaks\gitleaks.exe`) across **both** scopes:
   * Working tree scan (`--no-git`) -> `no leaks found` (`Exit Code: 0`); and
   * Full Git history scan (`--log-opts="--no-textconv"`) -> `no leaks found` (`Exit Code: 0`).
   * Record scan timestamps in `ISO 8601-1:2019` with explicit timezone offset (`+03:00` or `Z`).
4. **Prohibited Content & Git History Discipline:** Zero secrets, credentials, PII, or heavy lab binaries (`*.iso`, `*.vmdk`, `*.ova`, `*.pcap`, model weights) may enter Git. Never use `git push --force`, `git reset` to rewrite published history, or `git commit --amend`; publish changes strictly via standard `git commit` and `git push origin main`.

### 7.4 Avoiding Cryptographic Circularity in Commit References
A Git commit hash (`SHA-1`) cannot accurately reference itself inside the file being committed. Therefore:
* Inside the controlled document's Review/Approval or Change Log table, record `Pending Commit` (or the prior baseline commit for archival reference) at authoring time rather than guessing or amending a commit hash.
* Record the final authoritative Git commit SHA and `gitleaks` scan outputs externally in the Work Package Evidence Card (e.g., `WP-06-Evidence-Draft.md` during active package execution) and in the formal Phase 0 Evidence Index (`P0-T038`).

---

## 8. Exception Handling, Risk Acceptance, and Gate G0 Safeguards

### 8.1 Relationship Between Change Requests, Exception Requests, and Risk Acceptance (`P0-T003`, Section 3.4)
To eliminate ambiguity between modifying a rule, granting a temporary waiver, and accepting a risk, the following distinction is mandatory:

| Governance Mechanism | Purpose & Scope | Modifies Underlying Baseline Rule? | Requires Standalone `CHG-<Scope>-<NNN>`? | Requires `Risk-Register.md` (`RSK-*`) Linkage? |
|---|---|---|---|---|
| **Change Request (`CHG-*`)** | Permanently updates a controlled baseline, architecture, scope, template, acceptance criterion, or decision (`Tier 2` / `Tier 3`). | **Yes** (produces incremented version `V<M>.<m>` or superseding `ADR-*`). | **Always Mandatory.** | **Conditional** — mandatory if the change introduces, modifies, or mitigates any risk. |
| **Exception Request (`P0-T003` Sec. 3.4)** | Grants a bounded, temporary deviation from a specific non-Gate-G0 rule or standard without deleting or altering the underlying standard. | **No** (the baseline rule remains intact for all other cases). | **Always Mandatory** — logged as a `Tier 2` `CHG-<Scope>-<NNN>` record labeled `Type: Exception` specifying: exact rule, reason, impact, accountable Owner, active compensating controls, and explicit sunset/reassessment trigger. | **Always Mandatory** — every exception creates or elevates residual exposure and must link to a tracked `RSK-*` entry. |
| **Risk Acceptance (`Accepted` in `ISO 31000:2018`)** | Formal Owner decision to tolerate a documented residual risk (`RSK-*`) without further mitigation at the current stage (strictly prohibited for `Critical (16–25)` risks prior to `G0`). | **No** (governs risk disposition only). | **Conditional:** (a) **Required (`CHG-*`)** if accepting the risk involves deviating from any approved baseline policy/control (thereby also constituting an Exception) or altering a baseline control; (b) **Not Required** if accepting a `Low`/`Medium` residual risk solely within `Risk-Register.md` without violating any approved rule (recorded directly via `Risk-Register.md` controlled revision + Owner justification per `P0-T003` Sec. 3.4). | **Always Mandatory** (recorded inside `04-Risk-and-Decision-Management/Risk-Register.md` with justification, Owner, and review trigger). |

> **Binding Rule:** An Exception Request never silently deletes a requirement, and no `Accepted` risk or Exception takes effect without explicit `Mohammed (Owner)` sign-off and a documented reassessment trigger.

### 8.2 Non-Negotiable Gate G0 Safeguards
Aligned with `P0-T003` Section 3.5 and project governance rules:
* **Zero Waiver of Gate G0 Criteria:** No Exception Request or `CHG-*` may waive any mandatory Gate `G0` acceptance criterion.
* **Critical Risk Stop-Gate:** Any unresolved failure or `Critical (16–25)` risk in `Risk-Register.md` automatically blocks Gate `G0` approval (`P0-T040`) and cannot be bypassed via `Risk Acceptance`.
* **Evidence-Backed Closure Only:** External handoff summaries or unverified plans are prohibited as formal closure evidence (`RSK-P0-009`). Every task, decision, and change closure must link to verifiable repository artifacts, audit records, or scan outputs.

---

## 9. P0-T029 Acceptance Criteria Mapping

| Backlog / State Requirement (`P0-T029` / `WP-06` / `DEL-P0-008`) | Verification Mapping inside `GOV-P0-PRC-001` (`V1.1`) |
|---|---|
| **Task Objective:** Document the process for proposing, reviewing, approving, modifying, and closing decisions. | **Section 5** (`5.1 Proposal`, `5.2 Review`, `5.3 Approval`, `5.4 Modification, Reassessment & Superseding`, `5.5 Closure & Retirement`, and `5.6 Unified Status Vocabulary, Crosswalk & Transition Matrix`). |
| **Acceptance Criterion (Literal):** Each change has a record of its **date, reason, impact, approval, and updated version**. | **Section 6.1** (Tier boundaries & auto-escalation), **Section 6.2** (7-step procedure, 2-phase emergency protocol, centralized `CHG-*` ID allocation), **Section 6.3** (Mandatory `CHG-<Scope>-<NNN>` schema), **Section 6.4** (Standardized in-document `Change Log` schema for `Tier 1`–`Tier 3`), and **Section 11** (self-compliant Change Log). |
| **SSOT Compliance:** No duplication of existing `ADR` details from `Decision-Register.md` (`V1.2`). | **Section 2.3** & **Section 4** (Explicit SSOT boundary referencing `00-Governance/Decision-Register.md` / `REG-P0-DEC-001 V1.2` as sole index/SSOT for the six Phase 0 decisions without repeating their substantive content). |
| **Standards, Independence & Scope Alignment:** Aligned with `DOC-P0-SYS-001` (`V1.1`), `P0-T003`, and `DOC-P0-TPL-003` (`V1.1`) without modifying templates or `Backlog_v1.4.md` / `WBS_v1.3.md`. | **Sections 1, 2.3, 3.2, 5.1, 5.6, 7, & 8** (Exact path from `DOC-P0-SYS-001` Sec. 5 Row 12, practical QA reviewer independence rules, `Exception`/`Change`/`Risk Acceptance` matrix, and strict non-modification of out-of-scope baselines). |

---

## 10. Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.0` and remediated all 6 independent QA clarifying observations in `V1.1` (Minor/Major auto-escalation boundary, explicit Tier 1 Change Log rule without standalone `CHG-*`, 2-phase Emergency protocol, centralized `CHG-*` ID allocation & resubmission rules, Exception/Change/Risk Acceptance matrix, and practical QA reviewer independence) | `Submitted (Verified)` | `2026-12-01` | `Pending Commit` *(Recorded in `WP-06-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.0` (6 clarifying observations logged; core coverage confirmed) and verified remediation in `V1.1` | `Verified (All 6 QA Observations Remediated)` | `2026-12-01` | `QA-P0-T029-V1.0 / V1.1` |
| **Approver** | `Mohammed (Owner)` | Final acceptance review and baseline approval (`Effective Date` activation) | `Approved` | `2026-12-01` | `Recorded in WP-06-Evidence-Draft.md / P0-T038` |

---

## 11. Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-01` | `P0-T029` (`WP-06` / `DEL-P0-008`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function | Initial creation of the Decision and Change Management Process (`GOV-P0-PRC-001`) covering the 5-stage decision lifecycle, unified status crosswalk, 3-tier change classification, 7-step change procedure, mandatory `CHG-<Scope>-<NNN>` and Change Log schemas, archival immutability, dual-scope manual `gitleaks` gates, and Gate `G0` exception safeguards. Superseded prior to baseline approval (no `Archive/` copy required per `DOC-P0-SYS-001` Sec. 7.3.1). | Establishes initial `P0-T029` draft; independent QA review confirmed core coverage and logged 6 clarifying observations for operational precision. | `Mohammed (Owner)` / `Superseded (In Review)` (`2026-12-01`) |
| `V1.1` | `2026-12-01` | `P0-T029` (`QA Remediation & Baseline Approval`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified)* | Remediated all 6 QA audit observations and promoted `GOV-P0-PRC-001` to approved baseline: (1) added explicit `Auto-Escalation to Major` boundary rules in Sec. 6.1 covering acceptance criteria, security posture, risk ratings, scope, and templates; (2) explicitly confirmed `Tier 1 (Minor)` changes require no standalone `CHG-*` record when documented in the 5-field `Change Log` (Sec. 6.1, 6.2.A, 6.4); (3) split `Tier 3 (Emergency)` changes into Phase A immediate containment and Phase B 24-hour retroactive `CHG-*`/QA approval (Sec. 6.1, 6.2.B); (4) defined centralized `CHG-*` sequential allocation and permanent retirement/resubmission rules (Sec. 6.2.C, 6.3); (5) added governance matrix separating `Change Request`, `Exception Request`, and `Risk Acceptance` (Sec. 8.1); (6) documented practical enforcement of `Independent QA Audit Function` via isolated audit contexts and deterministic checks (Sec. 3.2); updated Sec. 7.3 to specify `git diff --cached --check` for staged new files. | Establishes the authoritative prospective decision and change governance baseline completing `P0-T029` (`WP-06` / `DEL-P0-008`); zero modifications to `Backlog_v1.4.md`, `WBS_v1.3.md`, `Decision-Register.md` (`V1.2`), `Risk-Register.md` (`V1.1`), or approved templates; zero pre-`G0` technical execution authorized. | `Mohammed (Owner)` / `Approved` (`2026-12-01`) |