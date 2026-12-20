# Decision Register - Master Roadmap V2.0

| Field | Value |
|---|---|
| Document ID | `REG-P0-DEC-001` |
| Version | `V3.0` |
| Lifecycle Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Project | `Master_Roadmap_V2` |
| Author | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| Reviewer | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. `3.2` - `QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Change Reference | `CHG-P1-001` (`Tier 2 - Major`, `04-Risk-and-Decision-Management/CHG-P1-001-Host-Readiness-ADRs-and-Decision-Register-V3.md`) |
| Last Updated | `2026-12-19` |
| Last Review Timestamp (`ISO 8601-1:2019`) | `2026-12-19T01:55:00+03:00` |
| Related Work Package / Task | `WP-06` / `P0-T028` / `DEL-P0-008`, Post-`ACT-P0-008` Reconciliation (`CHG-P0-008`), & Track B Wave 1 Host Readiness (`CHG-P1-001` / `OTD-P1-001` to `OTD-P1-003`) |
| Supersedes | `REG-P0-DEC-001 V2.0` *(Archived byte-for-byte at `00-Governance/Archive/Decision-Register-v2.0.md`)* |
| Repository Path | `00-Governance/Decision-Register.md` |

> **Governance Notice (`SSOT` per `GOV-P0-PRC-001` Sec. 4):** This register serves as the Single Source of Truth (`SSOT`) summary index for all program decisions and remains the authoritative record for the original six Phase 0 decisions (`ADR-P0-WBS-001` through `ADR-P0-COMP-001`). Every new detailed individual ADR stored under `04-Risk-and-Decision-Management/ADRs/` is indexed here by exactly one summary row and relative path **without duplicating its full ADR narrative**. Implementation and verification evidence for resulting controls are tracked separately in execution and evidence records (`GOV-P0-EVD-001`, `GOV-P0-EVD-002`).

## 1. Purpose

This register records and indexes decisions that affect governance, execution planning, repository controls, project documentation, backup continuity, and competency assessment across **Master Roadmap V2.0**. A decision marked **Approved** reflects an explicit Owner decision. Implementation and operational verification remain governed by separate evidence records before controls are treated as verified.

## 2. Decision Summary (Master SSOT Index)

| Decision ID | Topic | Status | Decision Summary | Authoritative Record / SSOT Path |
|---|---|---|---|---|
| `ADR-P0-WBS-001` | WBS and Backlog structure | `Approved` | Maintain separate WBS and Backlog files, linked through `WP-ID` and `Task-ID`. | Section `3` of this register |
| `ADR-P0-CHARTERS-001` | Project Charters | `Approved` | Prepare five detailed charters (`P1`-`P5`); review each independently, then conduct an integrated cross-project review. | Section `3` of this register |
| `ADR-P0-BACKUP-001` | Interim backup strategy | `Superseded (by ADR-P0-BACKUP-002)` | Interim Phase 0 arrangement using `GitHub Private` as central copy; reassessment trigger fulfilled and restore test passed under `ACT-P0-008` (`GOV-P0-EVD-002`, `7ff3974`). | Section `3` of this register *(Superseded by `ADR-P0-BACKUP-002`)* |
| `ADR-P0-BACKUP-002` | Permanent hybrid backup strategy | `Approved` | Permanent hybrid architecture (`GitHub Private` offsite remote + independent offline removable USB `git bundle --all` + `.sha256` sidecar), ratifying milestone + weekly cadence, `>= 3` retained bundles, `RPO`/`RTO`, and `Restore Test: Performed - Pass (2026-12-14)`. | `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` |
| `ADR-P0-SEC-001` | Secrets protection | `Approved - Phased Implementation (Phase 2 Activated)` | Phased hybrid secrets protection: Phase 1 manual dual-scope `gitleaks` + `.gitignore`; Phase 2 Fail-Closed `.githooks/pre-commit` (`100755`, `LF`) implemented and synthetic block-tested (`GOV-P0-EVD-002` Sec. `5`), with live clean-commit pass at `7ff3974` recorded externally in the `ACT-P0-008` Evidence Card; GitHub Secret Scanning remains unrelied-upon. | Section `3` of this register *(Phase 2 evidence: `05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md` & external `ACT-P0-008` Evidence Card)* |
| `ADR-P0-LEARNING-001` | Project learning and post-project review | `Approved` | Apply a structured guided implementation and 10-section `Post-Project-Learning-Review.md` to `P1`-`P5` and major assessable labs. | Section `3` of this register |
| `ADR-P0-COMP-001` | Competency validation model | `Approved` | Use self-assessment, practical evidence from projects/labs, evidence review, verified competency level, and gap tracking; supplementary tests only for evidence gaps. | Section `3` of this register |
| `ADR-P1-001` | Host OS upgrade and Kali dual-boot removal (`OTD-P1-001`) | `Approved` | Controlled in-place upgrade to `Windows 11 Pro` and manual removal of `Kali Linux Dual-Boot` (`Disk 0, Part 6` & `Part 7`, no partition shifting) subject to `>= 60 GB` OS free space, offline USB disconnect, `UEFI/Secure Boot/TPM 2.0/VBSStatus=2` preservation, single-download retention outside Git, and `7-10` day `Windows.old` removal prior to first VM. | `04-Risk-and-Decision-Management/ADRs/ADR-P1-001-Windows-11-Pro-Upgrade-and-Kali-Dual-Boot-Removal.md` |
| `ADR-P1-002` | Single primary Hypervisor and isolated virtual router (`OTD-P1-002`) | `Approved` | Standardize on `Microsoft Hyper-V` as sole primary Hypervisor with an isolated `Virtual Router VM` on `Private/Internal Virtual Switches` (zero direct `External Switch` lab VMs); uninstall `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` post-approval; preserve `VBSStatus=2`/`WSL2`; enforce `<= 24 GB RAM` VM ceiling, `>= 8 GB RAM` host reserve, and `Static Memory` for router/SIEM. | `04-Risk-and-Decision-Management/ADRs/ADR-P1-002-Hyper-V-Primary-Hypervisor-and-Isolated-Virtual-Router.md` |
| `ADR-P1-003` | Non-Git VM storage path, capacity cap, and SSD monitoring (`OTD-P1-003`) | `Approved` | Allocate a non-Git folder on secondary `NVMe` `Disk 1, Part 2` (`569.44 GB` free of `601.12 GB`, `Healthy`, `Wear=0`, `NOT Dirty`) for `VHDX`, `Checkpoints` (`<= 2` per VM), `ISO` installers, and heavy `P3` images under `<= 400 GB` cap, `>= 20%` (`>= 120 GB`) free headroom, `Hyper-V` path redirection, and `P1`/`P3`/`P5` `SSD` health checks; backup location remains closed in `ADR-P0-BACKUP-002`. | `04-Risk-and-Decision-Management/ADRs/ADR-P1-003-Secondary-NVMe-VM-Storage-Path-and-SSD-Monitoring.md` |

## 3. Phase 0 Inline Decision Records (`V1.1`/`V1.2` Lineage)

> **SSOT Pointer for Detailed Individual ADRs (`GOV-P0-PRC-001` Sec. 4):** Detailed individual ADRs authored from `DOC-P0-TPL-003` (`V1.2`) onward (starting with `ADR-P0-BACKUP-002`) reside exclusively in `04-Risk-and-Decision-Management/ADRs/` and are indexed in Section `2` above without duplicating their narrative text in Section `3`.

### ADR-P0-WBS-001 - Separate WBS and Backlog

- **Status:** `Approved`
- **Decision:** Keep the Work Breakdown Structure (WBS) and execution Backlog as two separate documents.
- **Linkage:** Use `WP-ID` to connect work packages and `Task-ID` to identify actionable backlog tasks. Maintain traceability between work packages, tasks, deliverables, and acceptance evidence.
- **Rationale:** The WBS represents scope decomposition and hierarchy; the Backlog supports execution-level task management. Separating them avoids mixing scope structure with changing task details.
- **Implications:** Both documents must use stable IDs and cross-reference each other. Changes to scope must be reflected in the WBS; task-level changes must be reflected in the Backlog.

### ADR-P0-CHARTERS-001 - Five Detailed Project Charters

- **Status:** `Approved`
- **Decision:** Prepare one detailed Project Charter for each of the five official projects (`P1`-`P5`).
- **Review approach:** Review each charter independently for completeness and acceptance criteria, then conduct an integrated review across all five charters for dependencies, overlaps, sequencing, and consistency.
- **Rationale:** Separating the five projects into dedicated charters prevents scope conflation and establishes unambiguous, auditable acceptance criteria per project, while the two-stage independent and integrated review eliminates cross-project dependency, sequencing, and hardware-constraint conflicts before Phase 1 begins.
- **Implications:** No project implementation begins during Phase 0. Charters define and govern future project execution.

### ADR-P0-BACKUP-001 - GitHub-Only Interim Backup Strategy (`Superseded`)

- **Status:** `Superseded (by ADR-P0-BACKUP-002)` *(Previously `Approved - Temporary`)*
- **Superseded By:** `ADR-P0-BACKUP-002` (`04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md`, approved under `CHG-P0-008`)
- **Historical Decision:** Used the private GitHub repository as the interim central copy for the Phase 0 workspace.
- **Operating controls (Historical):** Committed changes regularly and pushed them to the remote repository without placing secrets or credentials in ordinary repository content.
- **Rationale (Historical):** Phase 0 consisted exclusively of lightweight governance and documentation text artifacts suited to Git version control, making a private remote repository a practical interim offsite copy while avoiding premature backup infrastructure overhead and unnecessary internet bandwidth cost until non-Git lab assets were introduced.
- **Closure of Reassessment Trigger & Limitations:** The mandatory pre-`P1` reassessment trigger and isolated restore test were formally executed and verified on `2026-12-14` under `ACT-P0-008` / `CHG-P0-007` (`05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md`, `GOV-P0-EVD-002`, Commit `7ff3974`), closing `Restore Test: Not Performed` -> `Performed - Pass (2026-12-14)` and transitioning permanent backup governance to `ADR-P0-BACKUP-002`.

### ADR-P0-SEC-001 - Phased Secrets Protection

- **Status:** `Approved - Phased Implementation (Phase 2 Activated)`
- **Decision:** Adopt a phased hybrid approach to secrets protection.
- **Phase 1 (Active - Retained):** Maintain hardened `.gitignore` (expanded for heavy lab binaries at `7ff3974`); execute manual dual-scope `gitleaks v8.30.1` scans (`--no-git` and `--log-opts=--no-textconv`); inspect repository content and full Git history for accidental exposure (`GOV-P0-SEC-001 V2.0`, `d779bbf`).
- **Phase 2 (Activated & Verified at `7ff3974`):** Automated Fail-Closed `gitleaks v8.30.1` Git pre-commit hook deployed at `.githooks/pre-commit` (`100755`, `LF`, activated locally via `core.hooksPath = .githooks` and `GITLEAKS_BIN`), verified via live harmless synthetic blocking test (`Exit Code: 1`, immediate cleanup, `0` leaks) documented in `05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md` (`GOV-P0-EVD-002`, Sec. `5`), with the live clean-commit pass at Commit `7ff3974` recorded externally in the `ACT-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4` (corroborated by the `2026-12-16` live audit). Use a harmless test value only; never test with a real credential.
- **Platform-dependent control:** Do not rely on GitHub Secret Scanning until its availability and coverage are verified for this account and repository.
- **Incident handling:** If a real secret has been pushed, revoke or rotate it first. Removing the file alone does not invalidate an exposed credential; assess whether Git-history remediation is also required (`GOV-P0-PRC-001` Sec. `6.2.B`).
- **Rationale:** A phased hybrid model delivered immediate preventive and detective controls during Phase 0 governance authoring without relying on unverified platform features, and now provides verified automated pre-commit enforcement ahead of higher-risk technical lab execution in Phase 1+.

### ADR-P0-LEARNING-001 - Guided Project Execution and Post-Project Learning Review

- **Status:** `Approved`
- **Decision:** Each official project `P1`-`P5` must follow a structured lifecycle: project planning, guided implementation, completion/acceptance review, post-project technical review, competency assessment, and portfolio preparation.
- **Guided implementation:** Explain the relevant concept and reason for each technical choice, then proceed step by step with execution and verification. Do not advance past a gated step until the learner has performed it and confirmed the result.
- **Post-project record:** Create `Post-Project-Learning-Review.md` for each project.
- **Required review topics:** Project Summary; What I Learned; Skills Demonstrated; Technical Decisions; Problems & Solutions; Lessons Learned; Competency Assessment; Remaining Knowledge Gaps; Interview Questions & Answers; Next Learning Actions.
- **Applicability:** Apply the same review to major learning labs when they produce assessable outputs. Avoid duplicating practical tests where an existing project/lab artifact already provides sufficient evidence; add a supplementary task only to close a genuine evidence gap.
- **Rationale:** Completion of a project is not, by itself, proof of independent competency. The review connects implementation evidence to learning, demonstrated skills, and portfolio claims.
- **Traceability:** Link review findings and evidence to the Competency Matrix and project deliverables. The competency-validation model itself remains subject to the separate decision `ADR-P0-COMP-001`.

### ADR-P0-COMP-001 - Competency Validation Model

- **Status:** `Approved`
- **Decision:** Use three distinct layers: (1) Self-Assessment to record the learner's initial estimate; (2) Practical Evidence drawn primarily from the roadmap's projects and labs; and (3) Verified Competency, assigned only after reviewing the evidence against the competency expectations.
- **Evidence-first principle:** Official projects and major assessable labs are the primary practical validation mechanism. Do not create duplicate practical tests when existing artifacts adequately demonstrate the competency. Add a supplementary assessment only when evidence coverage is insufficient or ambiguous.
- **Required fields:** Competency; Target Level; Self-Assessed Level; Evidence Source; Evidence Link; Verification Status; Verified Level; Gap/Next Action.
- **Verification rule:** Completing a project or lab does not automatically prove every related competency. The evidence must be reviewed, and the verified level must reflect what the artifact and the learner's demonstrated explanation/execution actually support.
- **Review cadence:** Update the matrix after each major project/lab review and at any formally approved periodic review cadence (such as a Weekly Review once enacted as project policy).
- **Rationale:** This approach uses the practical work already required by the roadmap while keeping self-perception separate from demonstrated capability.

## 4. Change Control

- Do not silently overwrite an approved decision. Record material changes as a new revision or superseding decision per `GOV-P0-PRC-001`.
- Record the decision owner, date, status, rationale, consequences, and review trigger for future decisions in `04-Risk-and-Decision-Management/ADRs/` using `DOC-P0-TPL-003` (`V1.2`) and index them in Section `2` of this register without duplicating narrative text.
- Distinguish approval of a strategy from evidence that its controls have been implemented and tested.
- Keep source-derived requirements separate from engineering recommendations and implementation details.

## 5. Implementation Status Notes

This register records and indexes decisions; it does not itself certify that downstream controls have been implemented or tested. Verified execution evidence for Phase 0 secret scanning (`GOV-P0-SEC-001 V2.0`, Commit `d779bbf`) and Pre-`P1` hardening controls including `.gitignore` lab exclusions, automated `.githooks/pre-commit` enforcement, and independent removable USB restore verification (`GOV-P0-EVD-002 V1.0`, Commit `7ff3974`, plus external `ACT-P0-008` Evidence Card) is maintained separately in `01-Phase-0-Execution/` and `05-Evidence-and-Quality/`. Indexing `ADR-P1-001` through `ADR-P1-003` under `CHG-P1-001` reflects documentary host-readiness governance only; zero OS upgrades, partition deletions, hypervisor uninstallations, storage path changes, or VM builds have been executed under `CHG-P1-001`, and all post-execution runtime measurements remain deferred (`RSK-P0-009`).

## 6. Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.1` | `2026-11-15` | `P0-T028` (Initial Baseline) | `Mohammed (Owner)` / `Owner Review` | Baseline register recording the six Phase 0 decisions (`ADR-P0-WBS-001`, `ADR-P0-CHARTERS-001`, `ADR-P0-BACKUP-001`, `ADR-P0-SEC-001`, `ADR-P0-LEARNING-001`, `ADR-P0-COMP-001`). Superseded and archived to `00-Governance/Archive/Decision-Register-v1.1.md` prior to `V1.2` promotion. | Established initial Phase 0 decision register. | `Mohammed (Owner)` / `Approved (Superseded - Archived)` (`2026-11-15`) |
| `V1.2` | `2026-12-01` | `P0-T028` (`WP-06` / `DEL-P0-008`, Commit `c9ed8d2`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / `Owner Review` | Archived `V1.1` to `00-Governance/Archive/Decision-Register-v1.1.md`; standardized control metadata (`V1.2`, `Classification: Private`, `ISO 8601-1:2019` timestamp); added explicit `Rationale` fields to `ADR-P0-CHARTERS-001`, `ADR-P0-BACKUP-001`, and `ADR-P0-SEC-001`; aligned triggers with `RSK-P0-001`-`003`; added Change Log. Superseded and archived byte-for-byte to `00-Governance/Archive/Decision-Register-v1.2.md` prior to `V2.0` promotion. | Standardized `WP-06` decision register without changing approved decisions. | `Mohammed (Owner)` / `Approved (Superseded - Archived)` (`2026-12-01`) |
| `V2.0` | `2026-12-16` | `CHG-P0-008` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P0-008-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Archived `V1.2` byte-for-byte at `00-Governance/Archive/Decision-Register-v1.2.md`; indexed approved detailed ADR `ADR-P0-BACKUP-002` in Section `2` under SSOT rules (zero narrative duplication); updated `ADR-P0-BACKUP-001` status to `Superseded (by ADR-P0-BACKUP-002)` citing `GOV-P0-EVD-002` (`7ff3974`); updated `ADR-P0-SEC-001` status to `Approved - Phased Implementation (Phase 2 Activated)` attributing the synthetic block test to `GOV-P0-EVD-002` Sec. `5` and the live clean-commit pass at `7ff3974` to the external `ACT-P0-008` Evidence Card (`OBS-QA-CHG-P0-008-03`) while retaining GitHub Secret Scanning non-reliance; aligned Change Log schema to `GOV-P0-PRC-001` Sec. `6.4`; remediated `OBS-QA-CHG-P0-008-02` and `03` pre-commit. Zero substantive changes to `ADR-P0-WBS-001`, `ADR-P0-CHARTERS-001`, `ADR-P0-LEARNING-001`, or `ADR-P0-COMP-001`. | Reconciles Master Decision Register with verified `ACT-P0-008` controls and activates `04-Risk-and-Decision-Management/ADRs/` SSOT indexing ahead of Phase 1 OTD resolutions. | `Mohammed (Owner)` / `Approved` (`2026-12-16`) |
| `V3.0` | `2026-12-19` | `CHG-P1-001` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Archived `V2.0` byte-for-byte at `00-Governance/Archive/Decision-Register-v2.0.md` (`16,933` bytes, `SHA256: 510B2334ECC50990636B9E0B76541153D1361581B20DE891A9ECFDAAE98837A9`); indexed approved Track B Wave 1 host-readiness ADRs `ADR-P1-001` (`OTD-P1-001`), `ADR-P1-002` (`OTD-P1-002`), and `ADR-P1-003` (`OTD-P1-003`) in Section `2` using exactly one SSOT summary row each with zero narrative duplication in Section `3`; updated Section `5` to confirm zero host execution occurred under `CHG-P1-001` (`RSK-P0-009`). Zero modifications to the seven prior Phase 0 rows or Section `3` inline records. | Indexes approved Wave 1 host-readiness decisions (`ADR-P1-001` to `ADR-P1-003`) ahead of Wave 2 (`CHG-P1-002`) and manual Pre-VM host preparation. | `Mohammed (Owner)` / `Approved` (`2026-12-19`) |
