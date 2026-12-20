# Change Request CHG-P0-006 - DEL-P0-012 Canonical Path Unification (ACT-P0-007)

## 1. Document Control and Metadata

| Field | Value |
|---|---|
| **Document ID** | `CHG-P0-006` |
| **Title** | Change Request CHG-P0-006 - DEL-P0-012 Canonical Path Unification (`ACT-P0-007`) |
| **Version** | `V1.0` |
| **Status** | `Approved (Pending Implementation)` *(per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Work Package / Action** | Pre-`WP-10` Governance Remediation / `ACT-P0-007` (`QA-CHK-008`) |
| **Target Deliverable / Tasks** | `DEL-P0-003` (`WBS` Baseline Upgrade) & `DEL-P0-012` (`WP-10` / `P0-T041`-`P0-T042` Canonical Path Alignment) |
| **Submission Date** | `2026-12-13` |
| **Effective Date** | `2026-12-13` |
| **Evaluated Baseline Cut-Off** | `main...origin/main` at Commit `7e21cf4` (`7e21cf41a9852e0e049a18f20f9ce26302e2cb0b`, `66` commits, `2026-12-13T19:27:17+03:00`) |
| **Repository Path** | `04-Risk-and-Decision-Management/CHG-P0-006-DEL-P0-012-Canonical-Path-Unification.md` |
| **Archive Path** | `04-Risk-and-Decision-Management/Archive/` *(Not applicable for initial `V1.0`)* |
| **Supersedes** | `None` *(Initial `V1.0` Change Request)* |
| **Governing Process & Baselines** | `04-Risk-and-Decision-Management/Decision-and-Change-Management-Process.md` (`GOV-P0-PRC-001`, `V1.1`, `Approved`, `0c90405`); `01-Phase-0-Execution/Phase-0-Version-Change-Approval-Rules.md` (`P0-T003`, `V1.1`, `5f38f21`); `00-Governance/WBS_v1.4.md` (`GOV-P0-WBS-001`, `V1.4`, `c21351b`); `00-Governance/Backlog_v1.8.md` (`GOV-P0-BKL-001`, `V1.8`, `7e21cf4`); `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `d9b443a`); `05-Evidence-and-Quality/Phase-0-RTM.md` (`GOV-P0-RTM-001`, `V1.1`, `e878dfb`); `05-Evidence-and-Quality/Phase-0-Acceptance-Register.md` (`GOV-P0-ACC-001`, `V1.1`, `e878dfb`); `05-Evidence-and-Quality/Phase-0-QA-Checklist.md` (`GOV-P0-QAC-001`, `V1.1`, `e878dfb`); `05-Evidence-and-Quality/Phase-0-Evidence-Index.md` (`GOV-P0-EVD-001`, `V1.0`, `9bfdd85`); `05-Evidence-and-Quality/Phase-0-Gate-G0-Review.md` (`GOV-P0-G0R-001`, `V1.0`, `237d1fa`); `05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md` (`GOV-P0-G0D-001`, `V1.0`, `2b51fd5`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37); `ISO/IEC/IEEE 15289:2019`; `ISO 31000:2018`; `ISO 8601-1:2019` |

---

## 2. Formal Change Record (`GOV-P0-PRC-001` Sec. 6.3 Schema)

| Change Record Field | Recorded Value |
|---|---|
| **Change ID** | `CHG-P0-006` *(Verified next sequential unused ID per `GOV-P0-PRC-001` Sec. `6.2.C`: `0` hits in `git log --all --grep="CHG-P0-"` across `5` prior closed CRs `CHG-P0-001`-`CHG-P0-005`; explicitly confirmed as next sequential unused ID in `05-Evidence-and-Quality/Phase-0-Evidence-Index.md` Sec. `6.1` `L146`)* |
| **Change Tier** | `Tier 2 (Major)` *(Mandatory auto-escalation per `GOV-P0-PRC-001` Sec. `6.1` because the change updates an approved `WBS` baseline and canonical deliverable location; `WBS` increments minor version `V1.4 -> V1.5` consistent with `CHG-P0-004` precedent because Phase 0 scope, Work Packages, dependencies, and Gate `G0` criteria remain unchanged)* |
| **Change Date** | `2026-12-13` |
| **Prior Related / Rejected CHG ID** | `None` *(Sequential continuation after centrally closed `CHG-P0-001` through `CHG-P0-005`)* |
| **Requester & Responsible Owner** | `Mohammed (Owner)` |
| **Affected Artifacts & IDs** | **Modified / Created Controlled Baselines (`2` files + `1` `git mv` archive):**<br>1. `00-Governance/WBS_v1.4.md` -> archived read-only via `git mv` to `00-Governance/Archive/WBS_v1.4.md` and promoted to `00-Governance/WBS_v1.5.md` (`GOV-P0-WBS-001`, `V1.4 -> V1.5`).<br>2. `04-Risk-and-Decision-Management/CHG-P0-006-DEL-P0-012-Canonical-Path-Unification.md` (`CHG-P0-006`, `V1.0` - *This Record*).<br>**Affected Governance IDs:** `ACT-P0-007`, `QA-CHK-008`, `DEL-P0-003`, `DEL-P0-012`, `WP-10`, `P0-T041`, `P0-T042`, `REQ-P0-030`, `REQ-P0-031`, and newly reserved future Document ID `GOV-P0-TRN-001`.<br>**Explicitly Unmodified Baselines:** `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001` `V1.2`, already canonical), `00-Governance/Backlog_v1.8.md` (`7e21cf4`), `05-Evidence-and-Quality/Phase-0-RTM.md` (`V1.1`), `05-Evidence-and-Quality/Phase-0-Acceptance-Register.md` (`V1.1`), `05-Evidence-and-Quality/Phase-0-QA-Checklist.md` (`V1.1`), `05-Evidence-and-Quality/Phase-0-Evidence-Index.md` (`V1.0`), `05-Evidence-and-Quality/Phase-0-Gate-G0-Review.md` (`V1.0`), `05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md` (`V1.0`), `04-Risk-and-Decision-Management/Risk-Register.md` (`V1.1`), `00-Governance/Decision-Register.md` (`V1.2`), `00-Governance/Competency-Matrix.md` (`V1.4`), all `9` `README.md` files, `.gitignore`, and all `38` read-only archive snapshots. |
| **Reason & Change Description** | Execute mandatory Pre-`WP-10` governance action **`ACT-P0-007`** (`QA-CHK-008`, assigned to `Mohammed (Owner)` in `GOV-P0-ACC-001` `V1.1` Sec. `6`, `GOV-P0-QAC-001` `V1.1` Sec. `6.1`/`7.2`, and `GOV-P0-G0D-001` `V1.0` Sec. `6`-`7`) following formal `Gate G0 = Approved` enactment (`2b51fd5`) and `WP-09` closure (`7e21cf4`):<br>1. **Unify `DEL-P0-012` Canonical Repository Path:** Update `00-Governance/WBS_v1.5.md` Section `4` (`Expected Repository Location` for `DEL-P0-012`) from `01-Phase-0-Execution/` to **`05-Evidence-and-Quality/Phase-0-Closure-Handoff.md`**, achieving exact SSOT convergence with `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001` `V1.2`, Section `4.3` and Section `5` Row `16`) without requiring churn to `DOC-P0-SYS-001`.<br>2. **Standardize Pre-`WP-10` Document ID & Unified Artifact Structure:** Reserve unique permanent Document ID **`GOV-P0-TRN-001`** (verified `0` prior occurrences; conforms to `GOV-<Scope>-<TYPE>-<NNN>` in `DOC-P0-SYS-001` Sec. `6.3`) for `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md`, structured as a single unified `DEL-P0-012` artifact covering `P0-T041` (Phase 1 Transition Record) and a dedicated formal sign-off section for `P0-T042` (Phase 1 Start Confirmation gated on `Approved` Gate `G0`).<br>3. **Synchronize `WBS_v1.5.md` Internal Baseline Pointers (Option 3.1):** Update `WBS_v1.5.md` header `Backlog Baseline`, Section `1`, Section `3` (`WP-03`), Section `4` Deliverable Register statuses (`DEL-P0-001`-`DEL-P0-012`), Section `7` verification boundary note, and Section `8` `Current state` to align with `00-Governance/Backlog_v1.8.md` (`7e21cf4`, `40/42` - `95.2%`), `QA-RUN-P0-002` (`e878dfb`), and `Gate G0 = Approved` (`2b51fd5`), while keeping `WP-10` (`P0-T041`-`P0-T042`) strictly `Not Started` and `Phase 1` / `P1`-`P5` strictly prohibited. |
| **Impact Assessment** | Full 6-dimension Impact Assessment documented in Section `3` below. Zero scope change, zero dependency alteration, zero Gate `G0` waiver, zero authorization of `WP-10` artifact creation, `ACT-P0-008`, `Phase 1`, or Projects `P1`-`P5`. |
| **Approval Decision** | `Approved` |
| **Reviewer & Approver Sign-Off** | **Reviewer:** Independent QA Audit Function *(Isolated Audit Context)* - `QA-CHG-P0-006`: `Approved Ready` (`7/7 Pass`, `0 Critical/High/Medium`, `2026-12-13`)<br>**Approver:** `Mohammed (Owner)` - `Approved` (`2026-12-13`) |
| **Updated Version(s)** | `00-Governance/WBS_v1.5.md` (`GOV-P0-WBS-001`: `V1.4 -> V1.5`); `04-Risk-and-Decision-Management/CHG-P0-006-DEL-P0-012-Canonical-Path-Unification.md` (`CHG-P0-006`: `V1.0`) |
| **Archive Reference** | `00-Governance/Archive/WBS_v1.4.md` *(Relocated via `git mv` prior to `WBS_v1.5.md` staging with verified byte-for-byte SHA-256 `FB5749B730F02F701F84113B4F8997F7809FF441F5EE048145DB1411C9780E81`)* |
| **Implementation Evidence & Commit Reference** | Pre-draft read-only live audit on `7e21cf4` (`2026-12-13T20:18:28+03:00` to `2026-12-13T20:18:57+03:00`) verified `66` commits, `0 0` sync, `105` tracked files (`60` active `.md`, `38` archived `.md`, `7` non-Markdown), `60/60` byte-clean active `.md` (`ACTIVE_HYGIENE_ISSUES: 0`), `git diff --check = 0`, `HeavyBinaryCount: 0`, `0` path conflicts across all `9` `README.md` files, and live dual-scope `gitleaks v8.30.1` `Exit Code: 0` (`Scope 1 --no-git`: `1.74 MB`, `20:18:30+03:00`-`20:18:42+03:00`; `Scope 2 Git History`: `66` commits, `1.99 MB`, `20:18:42+03:00`-`20:18:57+03:00`). Post-`git add` verification and published Git commit SHA are recorded externally in the `ACT-P0-007` / `CHG-P0-006` Evidence Card and cited in `P0-T041` to avoid cryptographic circularity (`GOV-P0-PRC-001` Sec. `7.4`). |
| **Change Record Status** | `Approved (Pending Implementation)` *(Saved internally per `GOV-P0-PRC-001` Sec. `7.4` to avoid cryptographic circularity; external `Closed` state and published Git commit SHA recorded in the `ACT-P0-007` Evidence Card and cited in `P0-T041`)* |

---

## 3. Six-Dimension Impact Assessment (`GOV-P0-PRC-001` Sec. 6.2.A & 6.3)

| Dim # | Assessment Dimension | Concrete Impact Analysis & Controls |
|---|---|---|
| **1** | **Scope & Governance (`Master Roadmap`, `WBS`, `Backlog`, `P1`-`P5` Charters)** | Zero change to Phase 0 scope boundaries, out-of-scope technical exclusions, the ten Work Packages (`WP-01`-`WP-10`), the twelve deliverable IDs (`DEL-P0-001`-`DEL-P0-012`), or approved `P1`-`P5` charters. Resolves the sole pre-`WP-10` SSOT location conflict by aligning `WBS_v1.5.md` Section `4` with `DOC-P0-SYS-001` `V1.2` Section `4.3` and Section `5` Row `16` (`05-Evidence-and-Quality/Phase-0-Closure-Handoff.md`). Keeps `Backlog_v1.8.md` (`7e21cf4`) untouched so `Backlog_v1.9.md` remains dedicated to formal `WP-10` closure (`42/42`). |
| **2** | **Dependencies & Sequencing (`WP-*`, `P0-T*`, `DEL-*`)** | Zero change to `WBS` Section `5` (`Depends On` table preserved verbatim). Satisfies Step `2` (`ACT-P0-007`) of the mandatory post-`G0` sequence enacted in `GOV-P0-G0D-001` `V1.0` Section `7`, unblocking sequential entry into `WP-10` (`P0-T041`-`P0-T042`) without starting `WP-10`, `ACT-P0-008`, `Phase 1`, or `P1`-`P5`. |
| **3** | **Acceptance Criteria & `RTM`** | Zero relaxation or alteration of `REQ-P0-030`, `REQ-P0-031`, `P0-T041`, `P0-T042`, or Gate `G0` criteria. Preserves `Phase-0-RTM.md` (`V1.1`), `Phase-0-Acceptance-Register.md` (`V1.1`), and `Phase-0-QA-Checklist.md` (`V1.1`) as immutable pre-`WP-09` snapshots (`e878dfb`) to avoid unnecessary version churn; `CHG-P0-006` and `WBS_v1.5.md` serve as the authoritative closure evidence for `ACT-P0-007` and `QA-CHK-008` referenced directly inside `P0-T041`. |
| **4** | **Verification Evidence (`P0-T038`, `P0-T039`, `P0-T040`)** | Zero modification to closed `WP-09` baselines (`9bfdd85`, `237d1fa`, `2b51fd5`). Backed by deterministic read-only live audit on `7e21cf4` (`66` commits, `105` tracked files, exact SHA-256 verification of `WBS_v1.4.md`, `Backlog_v1.8.md`, `DOC-P0-SYS-001` `V1.2`, and `GOV-P0-G0D-001` `V1.0`), isolated QA review (`QA-CHG-P0-006`: `7/7 Pass`), and post-`git add` byte-hygiene and dual-scope `gitleaks v8.30.1` checks prior to commit. |
| **5** | **Security, Confidentiality & Classification (`P0-T009`, `ADR-P0-SEC-001`)** | Maintains default `Private` classification (`P0-T009`), `UTF-8` without `BOM`, zero `U+FFFD`, zero `NUL`, zero trailing whitespace (`git diff --cached --check = 0`), zero secrets/PII, zero deprecated legacy scope identifiers (per `DOC-P0-SYS-001` Sec. `2.2`), zero local workstation paths or email addresses, and mandatory post-`git add` dual-scope manual `gitleaks v8.30.1` scans (`Exit Code: 0`). Does not alter `.gitignore` or claim active pre-commit hook enforcement (`ACT-P0-008` remains Pre-`P1`). |
| **6** | **Downstream Documents, Risks (`RSK-*`), & `Profile C`** | Eliminates path ambiguity for `WP-10` authoring (`05-Evidence-and-Quality/Phase-0-Closure-Handoff.md`, `GOV-P0-TRN-001`) and preserves full `Profile C` (`32 GB RAM / 4 GB VRAM`, `600 GB SSD`) and `ACT-P0-008` (`RSK-P0-001`/`002`/`003`, including `Restore Test: Not Performed`) handoff obligations for mandatory capture inside `P0-T041`. Zero new risks introduced and zero unverified residual risk reductions in `Risk-Register.md` (`V1.1`). |

---

## 4. Scope Boundaries, Non-Authorization, and Implementation Gates

* **Strictly Out of Scope for `CHG-P0-006`:** This change does **not** author `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md`, does **not** start `WP-10` (`P0-T041`-`P0-T042`), does **not** execute `ACT-P0-008` (Pre-`P1` `.gitignore` heavy-binary patterns, automated `gitleaks` pre-commit hook block test, or backup reassessment / restore test), does **not** modify `Backlog_v1.8.md`, `DOC-P0-SYS-001` `V1.2`, `RTM`/`ACC`/`QAC` `V1.1`, `EVD`/`G0R`/`G0D` `V1.0`, `Risk-Register.md`, `Decision-Register.md`, `Competency-Matrix.md`, `README.md`, or any of the `38` read-only archive snapshots.
* **Phase 1 and Projects `P1`-`P5` Remain Strictly Prohibited:** Approving and committing `CHG-P0-006` closes **`ACT-P0-007` (`QA-CHK-008`) ONLY** to unblock `WP-10`. Per `05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md` (`GOV-P0-G0D-001` `V1.0`, Sec. `2.3` & `7`), **`Phase 1` technical execution, hypervisor/VM creation, SIEM deployment, and Projects `P1`-`P5` remain strictly prohibited until `WP-10` (`P0-T041`-`P0-T042`) is completed and approved.**
* **Mandatory Pre-Commit Verification Gates (Enforced Prior to `git commit`):**
  1. Isolated QA audit completion (`QA-CHG-P0-006`: `Approved Ready`, `7/7 Pass`) and explicit `Mohammed (Owner)` approval sign-off (`2026-12-13`).
  2. Read-only archival of `00-Governance/WBS_v1.4.md` to `00-Governance/Archive/WBS_v1.4.md` via `git mv` with `100%` byte-for-byte SHA-256 verification.
  3. Clean `UTF-8` without `BOM`, zero `U+FFFD`, zero `NUL`, zero trailing whitespace across all `61/61` active `.md` files, and `git diff --cached --check = 0` after `git add`.
  4. Clean post-`git add` dual-scope manual `gitleaks v8.30.1` scans (`--no-git` and `--log-opts="--no-textconv"`) returning `no leaks found` (`Exit Code: 0`), followed by standard `git commit` and `git push origin main` only.

---

## 5. Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Executed live read-only audit on `7e21cf4` (`66` commits, `105` tracked files, `60/60` clean active `.md`, live dual-scope `gitleaks v8.30.1` `Exit Code: 0`, `CHG-P0-006` uniqueness confirmed via `GOV-P0-EVD-001` `L146` and `0` git log hits) and authored `CHG-P0-006` `V1.0` & `WBS_v1.5.md` | `Submitted (Verified)` | `2026-12-13` | `Pending Commit` *(Recorded externally in `ACT-P0-007` Evidence Card / `P0-T041` per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Isolated QA audit of `CHG-P0-006` `V1.0` and `WBS_v1.5.md` against `GOV-P0-PRC-001` `V1.1`, `DOC-P0-SYS-001` `V1.2`, `Backlog_v1.8.md`, `GOV-P0-G0D-001` `V1.0`, `ACT-P0-007` / `QA-CHK-008`, and scope boundaries (`0 Critical/High/Medium`, `OBS-QA-CHG-P0-006-01`-`04` applied) | `Approved Ready (7/7 Pass)` | `2026-12-13` | `QA-CHG-P0-006` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2 (Major)` change approval authorizing `WBS_v1.4.md` archival, `WBS_v1.5.md` promotion, and `ACT-P0-007` closure following isolated QA completion | `Approved` | `2026-12-13` | `Recorded externally upon commit per GOV-P0-PRC-001 Sec. 7.4` |

---

## 6. Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-13` | `CHG-P0-006` (`ACT-P0-007` / `QA-CHK-008`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P0-006`: `Approved Ready`, `7/7 Pass`)* | Initial approved baseline of `Tier 2 (Major)` Change Request `CHG-P0-006` executing mandatory Pre-`WP-10` action `ACT-P0-007` on baseline `7e21cf4`: unifies `DEL-P0-012` canonical path in `00-Governance/WBS_v1.5.md` Section `4` to `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (matching `DOC-P0-SYS-001` `V1.2` Sec. `4.3` & Sec. `5` Row `16`), reserves Document ID `GOV-P0-TRN-001` with unified `P0-T041`/`P0-T042` structure, synchronizes `WBS_v1.5.md` internal pointers with `Backlog_v1.8.md` (`40/42`) and `Gate G0 = Approved` (`2b51fd5`), and archives `WBS_v1.4.md` read-only via `git mv` while leaving `DOC-P0-SYS-001`, `Backlog_v1.8.md`, `RTM`/`ACC`/`QAC` `V1.1`, `WP-09` baselines, and all `38` archive files untouched. | Closes `ACT-P0-007` and `QA-CHK-008` to unblock `WP-10` (`P0-T041`-`P0-T042`); zero change to Phase 0 scope, Work Packages, dependencies, or Gate `G0` criteria; does not start `WP-10`, `ACT-P0-008`, `Phase 1`, or Projects `P1`-`P5`. | `Mohammed (Owner)` / `Approved` (`2026-12-13`) |
