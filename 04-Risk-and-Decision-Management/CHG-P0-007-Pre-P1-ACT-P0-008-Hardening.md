# Change Request Record - CHG-P0-007 (Pre-P1 Mandatory Hardening ACT-P0-008)

## 1. Document Control and Metadata

| Field | Value |
|---|---|
| **Document ID / Change ID** | `CHG-P0-007` |
| **Title** | Pre-P1 Mandatory Hardening (`ACT-P0-008`) - Heavy-Binary `.gitignore`, Automated `gitleaks` Pre-Commit Hook, and Backup Reassessment with Restore Test |
| **Version** | `V1.0` |
| **Document Lifecycle Status** | `Approved` |
| **Change Record Status** | `Approved (Pending Implementation)` *(Transitions externally to `Closed` in the `ACT-P0-008` Evidence Card upon verified commit and push to `origin/main` per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Change Tier** | `Tier 2 (Major)` *(Auto-escalated per `GOV-P0-PRC-001` Sec. `6.1`: modifies repository security controls, `.gitignore`, automated `ADR-P0-SEC-001` enforcement, and reassesses interim `ADR-P0-BACKUP-001`)* |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author / Requester** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. `3.2`)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Change / Submission Date** | `2026-12-14` |
| **Effective Date** | `2026-12-14` |
| **Baseline Cut-Off Evaluated** | `main...origin/main` at Commit `6516ab3` (`6516ab3468f9611008624cf50563fda0a22d8468`, `69` commits, `2026-12-14T00:27:01+03:00`) |
| **Repository Path** | `04-Risk-and-Decision-Management/CHG-P0-007-Pre-P1-ACT-P0-008-Hardening.md` |
| **Archive Path** | `04-Risk-and-Decision-Management/Archive/` |
| **Supersedes** | `None` *(Initial `V1.0` approved baseline)* |
| **Governing References** | `04-Risk-and-Decision-Management/Decision-and-Change-Management-Process.md` (`GOV-P0-PRC-001`, `V1.1`); `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001`, `V1.0`); `05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md` (`GOV-P0-G0D-001`, `V1.0`); `00-Governance/Decision-Register.md` (`REG-P0-DEC-001`, `V1.2`); `04-Risk-and-Decision-Management/Risk-Register.md` (`RSK-REG-P0-001`, `V1.1`); `01-Phase-0-Execution/Phase-0-Gitignore-Evidence.md` (`P0-T007`, `V1.1`); `01-Phase-0-Execution/Phase-0-Secret-Scanning-Evidence.md` (`GOV-P0-SEC-001`, `V2.0`); `01-Phase-0-Execution/Phase-0-Backup-Strategy.md` (`P0-T010`, `V1.1`) |
| **ISO Alignment** | `ISO 9001:2026` (Cl. 7.5, 8.6); `ISO/IEC 27001:2022/Amd 1:2024` (Cl. 7.5, A.5.12/A.5.13/A.5.37, A.8.13); `ISO 31000:2018`; `ISO/IEC/IEEE 15289:2019`; `ISO 8601-1:2019` |

---

## 2. Mandatory Formal Change Record (`GOV-P0-PRC-001` Sec. `6.3`)

| Change Record Field | Recorded Value |
|---|---|
| **Change ID** | `CHG-P0-007` *(Allocated sequentially after `CHG-P0-006` via Sec. `6.2.C` uniqueness verification: `0` prior hits in repository files and Git log)* |
| **Change Tier** | `Tier 2 (Major)` |
| **Change Date** | `2026-12-14` |
| **Prior Related / Rejected CHG ID** | `None` |
| **Requester & Responsible Owner** | `Mohammed (Owner)` |
| **Affected Artifacts & IDs** | **Modified (`1`):** `.gitignore` (root). **Added (`3`):** `.githooks/pre-commit` (Git index mode `100755`, `LF`); `04-Risk-and-Decision-Management/CHG-P0-007-Pre-P1-ACT-P0-008-Hardening.md` (`V1.0`); `05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md` (`GOV-P0-EVD-002`, `V1.0`). **Linked IDs:** `ACT-P0-008`, `RSK-P0-001`, `RSK-P0-002`, `RSK-P0-003`, `ADR-P0-SEC-001`, `ADR-P0-BACKUP-001`, `OBS-QA-P0-T036-02`, `QA-CHK-017`, `OTD-P1-003` *(backup-location linkage only)*, `GOV-P0-TRN-001`, `GOV-P0-G0D-001`. **Untouched (`0` modifications):** All closed Phase 0 baselines (`Backlog_v1.9.md`, `WBS_v1.5.md`, `Phase-0-Closure-Handoff.md`, `Phase-0-Gate-G0-Decision.md`, `Decision-Register.md`, `Risk-Register.md`, `README.md`, `01-Phase-0-Execution/*`) and all `40` read-only files in `Archive/`. |
| **Reason & Change Description** | Executes and verifies all three mandatory Pre-`P1` hardening controls required under **`ACT-P0-008`** prior to creating the first `P1` virtual machine or downloading heavy lab binaries: **(A)** harden root `.gitignore` with deterministic exclusion patterns for VM images/disks/snapshots, packet captures/DFIR artifacts, AI model weights, and large archives/bundles without affecting any of the `109` currently tracked files (`RSK-P0-003`, `OBS-QA-P0-T036-02`, `QA-CHK-017`); **(B)** deploy a tracked Fail-Closed `gitleaks v8.30.1` Git `pre-commit` hook at `.githooks/pre-commit` (`100755`, `LF`) via local `core.hooksPath` and verify live blocking using a harmless synthetic test value removed immediately prior to any commit (`ADR-P0-SEC-001`, `DOC-P0-SYS-001` Sec. `8.2`, `RSK-P0-001`); and **(C)** reassess the interim GitHub-Only backup strategy (`ADR-P0-BACKUP-001`, `P0-T010`, `RSK-P0-002`) by introducing an independent offline `git bundle --all` + `.sha256` backup on a dedicated removable external USB volume and executing a documented isolated restore test to close **`Restore Test: Not Performed`**. |
| **Impact Assessment** | Completed across all `6` mandatory dimensions in Section `3` below. |
| **Approval Decision** | **`Approved`** *(Owner sign-off enacted `2026-12-14` following Independent QA verdict `QA-CHG-P0-007-V1.0` and pre-commit remediation of `OBS-QA-CHG-P0-007-01`, `02`, `03`, `04`, and `06`)* |
| **Reviewer & Approver Sign-Off** | Reviewer: Independent QA Audit Function (`QA-CHG-P0-007-V1.0`: `Approved with Minor Observations`, `7/7 Pass`, `0 Critical/High`, `2026-12-14`) \| Approver: `Mohammed (Owner)` (`Approved`, `2026-12-14`) |
| **Updated Version(s)** | `CHG-P0-007` (`V1.0`), `GOV-P0-EVD-002` (`V1.0`), `.gitignore` (Pre-`P1` hardened revision), `.githooks/pre-commit` (initial tracked hook, mode `100755`). Zero version changes to closed Phase 0 documents in this commit. |
| **Archive Reference** | `Not applicable` *(New `V1.0` controlled governance records; `.gitignore` is a root Git configuration artifact preserved historically at Commit `6516ab3`, `731` bytes, `SHA256: FD57BA1FCEF8981D61B53E83072556D4FBF5274ED0F6F2F98A8B0132133C2D5E`; zero closed `Approved` Markdown baselines modified).* |
| **Implementation Evidence & Commit Reference** | Live control verification evidence recorded in `05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md` (`GOV-P0-EVD-002`, `V1.0`). Final Git commit SHA, clean hook pass on commit, `git diff --cached --check`, `100755` stage proof, and post-`git add` dual-scope `gitleaks v8.30.1` logs are recorded externally in the `ACT-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`. |
| **Change Record Status** | `Approved (Pending Implementation)` *(Recorded externally as `Closed` in the `ACT-P0-008` Evidence Card upon verified commit and push to `origin/main` per `GOV-P0-PRC-001` Sec. `7.4`)* |

---

## 3. Six-Dimension Impact Assessment (`GOV-P0-PRC-001` Sec. `6.2.A` Step `2`)

| # | Impact Dimension | Assessed Impact & Safeguards |
|---|---|---|
| **1** | **Scope & Governance (`Master Roadmap`, `WBS`, `Backlog`, `P1`-`P5` Charters)** | Strictly confined to mandatory Pre-`P1` hardening (`ACT-P0-008`) authorized after formal Phase 0 closure (`6516ab3`). Introduces zero scope expansion, zero prohibited legacy identifiers (per `DOC-P0-SYS-001` Sec. `2.2`), zero VMs, zero Hypervisor installation, zero ISO/Ollama downloads, and zero `P1`-`P5` technical lab builds. All closed Phase 0 baselines (`Backlog_v1.9.md`, `WBS_v1.5.md`, `Phase-0-Closure-Handoff.md`, `Phase-0-Gate-G0-Decision.md`) and all `40` `Archive/` files remain `100%` unmodified. |
| **2** | **Dependencies & Sequencing (`WP-*`, `P0-T*`, `DEL-*`, `OTD-P1-*`)** | Fulfills Sequence Step `5` (`ACT-P0-008`) defined in `GOV-P0-TRN-001` Sec. `4.3` prior to Phase 1 technical execution. Links exclusively to the independent backup-location component of `OTD-P1-003` without executing SSD SMART diagnostics, VM-image storage provisioning, or any of `OTD-P1-001`, `002`, `004`, `005`, `006`, or `007`. |
| **3** | **Acceptance Criteria & `RTM`** | Satisfies `OBS-QA-P0-T036-02` and `QA-CHK-017` (heavy-binary `.gitignore` patterns verified via `git check-ignore`), completes the deferred automated hook requirement of `ADR-P0-SEC-001` / `DOC-P0-SYS-001` Sec. `8.2`, and satisfies the reassessment and documented restore-test exit condition of `ADR-P0-BACKUP-001` / `P0-T010`. Does not retroactively alter closed Phase 0 `RTM` or Acceptance Register records. |
| **4** | **Verification Evidence (`GOV-P0-EVD-002` & External Evidence Card)** | Establishes a standalone auditable Pre-`P1` evidence record (`05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md`, `GOV-P0-EVD-002`) grounded strictly in deterministic live outputs captured on `2026-12-14` (`git check-ignore`, live hook blocking test, `git bundle verify` + isolated restore comparison). External commit SHA and post-`git add` scan outputs remain separated per `GOV-P0-PRC-001` Sec. `7.4`. |
| **5** | **Security, Confidentiality & Classification (`P0-T009`, `ADR-P0-SEC-001`)** | Strengthens preventive security posture without relaxing any existing control: `.githooks/pre-commit` enforces **Fail-Closed** staged secret scanning via `gitleaks v8.30.1` (`protect --staged --redact`) with zero hardcoded workstation paths inside the repository and executable mode `100755` (`LF`) preserved in Git index for cross-platform portability (`OBS-QA-CHG-P0-007-02`). The synthetic blocking test used a harmless non-functional test pattern assembled at runtime and removed immediately before any commit, confirmed clean by post-test dual-scope `gitleaks v8.30.1` (`Exit Code: 0`). Classification remains `Private`. |
| **6** | **Downstream Documents, Risks (`RSK-*`) & `Profile C`** | Fully aligned with `host Profile C` (`32 GB RAM / 4 GB VRAM`, `600 GB SSD`) and the high internet data cost constraint (`RSK-P0-003`): heavy lab binaries are blocked locally from Git, and offline `git bundle --all` backups consume zero internet bandwidth (`8.42 MB` bundle stored on an independent removable USB volume). **Non-Premature Risk Reduction Safeguard:** This commit makes **zero** edits to `04-Risk-and-Decision-Management/Risk-Register.md` (`V1.1`) or `00-Governance/Decision-Register.md` (`V1.2`); any subsequent residual-risk rating update (`RSK-P0-001`, `RSK-P0-002`, `RSK-P0-003`) or superseding backup ADR promotion shall execute in a separate controlled commit **only after** `CHG-P0-007` and `GOV-P0-EVD-002` are committed and verified on `origin/main`. |

---

## 4. Implementation Plan and Pre-Commit Gate Conditions

1. **Verify Live Controls (Completed `2026-12-14`):** Executed and captured deterministic evidence for Control (C) USB bundle + isolated restore test, Control (A) `.gitignore` hardening + `git check-ignore` matrix (`0/109` tracked conflicts), and Control (B) `.githooks/pre-commit` Fail-Closed deployment + harmless synthetic blocking test (`Exit Code: 1`, immediate cleanup, `HEAD` unchanged at `6516ab3`).
2. **Independent QA Audit (`Isolated QA` - Completed `2026-12-14`):** Audited under `QA-CHG-P0-007-V1.0` (`Approved with Minor Observations`, `7/7 Pass`, `0 Critical/High`); mandatory `Medium` observations (`OBS-QA-CHG-P0-007-01` & `02`) and optional `Low` polish items (`OBS-QA-CHG-P0-007-03`, `04`, `06`) remediated prior to staging.
3. **Owner Formal Approval (Completed `2026-12-14`):** `Mohammed (Owner)` enacted formal `Tier 2 (Major)` approval and `Effective Date: 2026-12-14`.
4. **Mandatory Pre-Commit Gates (Post-`git add`):** Confirm exact staged file count (`4` files only: `M .gitignore`, `A .githooks/pre-commit` at mode `100755` with `LF`, `A CHG-P0-007`, `A GOV-P0-EVD-002`), `100%` immutability of all closed Phase 0 baselines and `40` `Archive/` files, `100%` UTF-8 no-BOM / zero `U+FFFD` / zero `NUL` / zero mojibake / zero trailing-whitespace compliance across `64/64` active `.md` files, `git diff --cached --check` = `0`, and dual-scope `gitleaks v8.30.1` **after `git add`** (`Exit Code: 0`).
5. **Clean Hook Commit & Remote Sync:** Commit via standard `git commit` (proving live clean pass through `.githooks/pre-commit` with `Exit Code: 0`) and publish strictly via `git push origin main` (zero force-push, reset, or amend), then record the final commit SHA and logs in the external `ACT-P0-008` Evidence Card.

---

## 5. Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Executed pre-flight read-only audit on `6516ab3`, executed and verified all three `ACT-P0-008` controls, authored `CHG-P0-007` (`V1.0`) and `GOV-P0-EVD-002` (`V1.0`), and remediated all `QA-CHG-P0-007-V1.0` observations (`OBS-QA-CHG-P0-007-01`, `02`, `03`, `04`, `06`) pre-commit | `Submitted (Verified)` | `2026-12-14` | `Pending Commit` *(Recorded externally in `ACT-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent isolated QA audit of `CHG-P0-007` (`V1.0`), `GOV-P0-EVD-002` (`V1.0`), `.gitignore`, and `.githooks/pre-commit` across all `7` dimensions (`OBS-QA-CHG-P0-007-05` closed; `01` & `02` mandatory pre-commit remediated) | `Approved with Minor Observations (7/7 Pass - 0 Critical/High)` | `2026-12-14` | `QA-CHG-P0-007-V1.0` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2 (Major)` change approval and `Effective Date` activation after Isolated QA verification and pre-commit remediation of `OBS-QA-CHG-P0-007-01`, `02`, `03`, `04`, and `06` | `Approved` | `2026-12-14` | `Recorded externally in ACT-P0-008 Evidence Card per GOV-P0-PRC-001 Sec. 7.4` |

---

## 6. Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-14` | `CHG-P0-007` (`Tier 2 - Major` / `ACT-P0-008`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P0-007-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Approved `Tier 2 (Major)` Pre-`P1` hardening change (`ACT-P0-008`) across `.gitignore`, `.githooks/pre-commit` (Git index mode `100755`, `LF`), and independent USB backup reassessment with isolated restore verification (`GOV-P0-EVD-002`); remediated all `QA-CHG-P0-007-V1.0` observations (`OBS-QA-CHG-P0-007-01`, `02`, `03`, `04`, `06`) prior to staging and commit. | Enacts formal change authorization and 6-dimension impact control for `ACT-P0-008` while preserving `100%` of closed Phase 0 baselines, all `40` `Archive/` files, and current unreduced risk ratings pending post-commit follow-up. | `Mohammed (Owner)` / `Approved` (`2026-12-14`) |
