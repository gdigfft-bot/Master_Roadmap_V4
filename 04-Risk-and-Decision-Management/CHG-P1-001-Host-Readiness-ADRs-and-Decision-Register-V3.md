# Change Request Record - CHG-P1-001: Wave 1 Host Readiness ADRs (ADR-P1-001 to ADR-P1-003) and Decision Register V3.0

## 1. Change Record Control Metadata (`GOV-P0-PRC-001` Sec. `6.3`)

| Field | Recorded Value |
|---|---|
| **Change ID** | `CHG-P1-001` |
| **Change Tier** | `Tier 2 (Major)` |
| **Change Date** | `2026-12-19` |
| **Prior Related / Rejected CHG ID** | `None` *(Follows closed Track A baseline `CHG-P0-008` at Commit `34934b5`)* |
| **Requester & Responsible Owner** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. `3.2` - `QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Version** | `V1.0` |
| **Submission Date** | `2026-12-19` |
| **Effective Date** | `2026-12-19` |
| **Approval Decision** | `Approved` *(`Mohammed (Owner)`, `2026-12-19` following `QA-CHG-P1-001-V1.0`)* |
| **Updated Version(s)** | `ADR-P1-001` (`V1.0` new), `ADR-P1-002` (`V1.0` new), `ADR-P1-003` (`V1.0` new), `00-Governance/Decision-Register.md` (`REG-P0-DEC-001`: `V2.0` -> `V3.0`) |
| **Archive Reference** | `00-Governance/Archive/Decision-Register-v2.0.md` *(Byte-for-byte copy of `V2.0`: `16,933` bytes, `SHA256: 510B2334ECC50990636B9E0B76541153D1361581B20DE891A9ECFDAAE98837A9`)* |
| **Baseline Cut-Off Evaluated** | `main...origin/main` at Commit `34934b5` (`34934b544f0c44707fb98f30f4c67f7267d65887`, `71` commits, `2026-12-16T06:56:35+03:00`) |
| **Implementation Evidence & Commit Reference** | `Pending Commit` *(Pre-commit verification outputs, post-`git add` dual-scope `gitleaks v8.30.1` logs, `.githooks/pre-commit` execution, final Git commit SHA, and updated removable USB `git bundle --all` + `.sha256` verification recorded externally in the `CHG-P1-001` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Change Record Status** | `Approved (Pending Implementation)` *(Internal pre-commit state per `GOV-P0-PRC-001` Sec. `7.4`; externally `Closed` in the `CHG-P1-001` Evidence Card after commit, push, and USB bundle verification)* |
| **Repository Path** | `04-Risk-and-Decision-Management/CHG-P1-001-Host-Readiness-ADRs-and-Decision-Register-V3.md` |

---

## 2. Affected Artifacts, Exact 6-Path Scope, and Strict Non-Modification Boundaries

### 2.1 Authorized Wave 1 File Scope (Exact `6` Repository Paths)

| # | Repository Path | Action | Document ID & Version | Purpose |
|---|---|---|---|---|
| 1 | `04-Risk-and-Decision-Management/CHG-P1-001-Host-Readiness-ADRs-and-Decision-Register-V3.md` | `Create` | `CHG-P1-001` (`V1.0`) | Formal `Tier 2 (Major)` Change Request record governing Track B Wave 1. |
| 2 | `04-Risk-and-Decision-Management/ADRs/ADR-P1-001-Windows-11-Pro-Upgrade-and-Kali-Dual-Boot-Removal.md` | `Create` | `ADR-P1-001` (`V1.0`) | Detailed ADR resolving `OTD-P1-001` / `DEC-01` using `DOC-P0-TPL-003` (`V1.2`, Sec. `3-11`). |
| 3 | `04-Risk-and-Decision-Management/ADRs/ADR-P1-002-Hyper-V-Primary-Hypervisor-and-Isolated-Virtual-Router.md` | `Create` | `ADR-P1-002` (`V1.0`) | Detailed ADR resolving `OTD-P1-002` / `DEC-02` using `DOC-P0-TPL-003` (`V1.2`, Sec. `3-11`). |
| 4 | `04-Risk-and-Decision-Management/ADRs/ADR-P1-003-Secondary-NVMe-VM-Storage-Path-and-SSD-Monitoring.md` | `Create` | `ADR-P1-003` (`V1.0`) | Detailed ADR resolving `OTD-P1-003` / `DEC-03` using `DOC-P0-TPL-003` (`V1.2`, Sec. `3-11`). |
| 5 | `00-Governance/Archive/Decision-Register-v2.0.md` | `Create (Archive)` | `REG-P0-DEC-001` (`V2.0` Archived) | Immutable byte-for-byte archive of `Decision-Register.md V2.0` prior to `V3.0` promotion. |
| 6 | `00-Governance/Decision-Register.md` | `Modify` | `REG-P0-DEC-001` (`V2.0` -> `V3.0`) | SSOT master index promotion adding one summary row each for `ADR-P1-001` through `ADR-P1-003` with zero narrative duplication. |

### 2.2 Strictly Prohibited Modifications and Execution Boundaries
* **Prohibited Repository Modifications:** This change makes **zero** modifications to `04-Risk-and-Decision-Management/Risk-Register.md` (`V2.0`, `37,909` bytes, `SHA256: 5C24608FC5BE32EC806C12BC91DC6706E4E7752B423EF7AE1400CE6C210D3B80`), `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` (`V1.0`, `15,802` bytes, `SHA256: CC6E9B44C791EB6E1BDD1B76ECEF8E7EA6103F4B1032834F8390F8A5DF9DF5C0`), `04-Risk-and-Decision-Management/CHG-P0-008-Post-ACT-P0-008-Registers-and-Backup-ADR.md` (`V1.0`, `13,996` bytes, `SHA256: C7029BE1A5E1725CFCDCBA0636EBA933B243FE74933656860308B1C5F995102E`), `CHG-P0-007`, `GOV-P0-EVD-002`, any closed Phase 0 baseline (`Backlog_v1.9.md`, `WBS_v1.5.md`, `P1`-`P5` Charters, `GOV-P0-TRN-001`, `GOV-P0-G0D-001`), any master template (`DOC-P0-TPL-*`), `.gitignore`, `.githooks/pre-commit`, or any of the `42` existing read-only files in `Archive/` directories.
* **No Wave Mixing:** Lab design and test-scope decisions (`OTD-P1-004` through `OTD-P1-007` / `DEC-04` through `DEC-07`) are strictly isolated to a separate subsequent `Tier 2 (Major)` change (`CHG-P1-002`, Wave 2) executed only after `CHG-P1-001` is committed, pushed, and backed up to removable USB.
* **Zero Technical Execution During `CHG-P1-001`:** Approving and committing `CHG-P1-001` performs **zero** host or lab technical operations: no OS upgrade, no partition deletion, no `VirtualBox` or `VMware` uninstallation, no `Hyper-V` path reconfiguration, no `VM` creation, no `ISO` or `Ollama` downloads, and no `Wazuh` deployment.

---

## 3. Reason and Change Description

Following closure of Phase 0 (`6516ab3`), mandatory Pre-`P1` hardening (`ACT-P0-008` / `CHG-P0-007` at `7ff3974`), and Track A governance reconciliation (`CHG-P0-008` at `34934b5`), `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` `V1.0`, Section `6`) mandates formal ADR resolution of the three physical host-readiness open technical decisions (`OTD-P1-001`, `OTD-P1-002`, `OTD-P1-003`) before creating the first `P1` virtual machine.

In an independent decision-making session grounded in live read-only host diagnostics (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`), `Mohammed (Owner)` finalized decisions `DEC-01`, `DEC-02`, and `DEC-03`. `CHG-P1-001` codifies those three binding decisions as controlled detailed ADRs (`ADR-P1-001` through `ADR-P1-003`) under `04-Risk-and-Decision-Management/ADRs/` using `DOC-P0-TPL-003` (`V1.2`, Sections `3-11`, with Section `11` aligned to `GOV-P0-PRC-001` Section `6.4`), archives `Decision-Register.md V2.0` byte-for-byte to `00-Governance/Archive/Decision-Register-v2.0.md`, and upgrades `00-Governance/Decision-Register.md` to `V3.0` to index `ADR-P1-001` through `ADR-P1-003` under strict SSOT separation.

---

## 4. Six-Dimension Impact Assessment (`GOV-P0-PRC-001` Sec. `6.2.A` & `6.3`)

| Impact Dimension | Concrete Evaluation |
|---|---|
| **1. Scope & Governance** | Remains strictly within post-`G0` Phase 1 documentary governance under `GOV-P0-TRN-001` Sec. `6` and `REQ-P0-030`. Adds `3` detailed host-readiness ADRs (`ADR-P1-001` to `ADR-P1-003`) and indexes them in `REG-P0-DEC-001 V3.0` without altering any closed Phase 0 deliverable, project charter (`P1`-`P5`), or master template. Expected tracked inventory transitions from `116` (`66` active `.md` + `42` archived `.md` + `8` non-Markdown) at `71` commits to `121` (`70` active `.md` + `43` archived `.md` + `8` non-Markdown) at `72` commits. |
| **2. Dependencies & Sequencing** | Prerequisite `CHG-P0-008` (`34934b5`, `2026-12-16T06:56:35+03:00`) is closed and synced (`0 0`) with `origin/main` and verified across `3/3` removable USB bundles (`6516ab3`, `7ff3974`, `34934b5`). Completing `CHG-P1-001` establishes binding host-readiness governance (`OTD-P1-001` to `OTD-P1-003`) ahead of Track B Wave 2 (`CHG-P1-002`: `OTD-P1-004` to `OTD-P1-007`) and prior to manual host upgrade, hypervisor cleanup, `Hyper-V` storage redirection, or first `P1` VM creation. |
| **3. Acceptance Criteria & `RTM`** | Satisfies `REQ-P0-030` carry-forward resolution rules in `GOV-P0-TRN-001` Sec. `6` (authoring detailed ADRs from `DOC-P0-TPL-003 V1.2` and indexing in `REG-P0-DEC-001` via SSOT without narrative duplication) and `GOV-P0-PRC-001` Sec. `6.3`, `6.4`, `7.2`, `7.3`, and `7.4` (including all five literal `P0-T029` change-log fields: Date, Reason, Impact, Approval, Updated Version). Zero modification or relaxation of any Gate `G0` or `P1`-`P5` acceptance criterion. |
| **4. Verification Evidence** | Grounded in two live deterministic read-only audits plus Owner-verified host supplements: (a) Pre-Track Host Diagnostics Read-Only Audit (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`) capturing OS (`Windows 10 Pro 22H2`, `Build 19045.6466`), `31.77 GB` RAM, `UEFI/Secure Boot/TPM 2.0/VBSStatus=2`, `Hyper-V` enabled with `VIRTUALBOX_INSTALLED=True` and `VMWARE_INSTALLED=True`, Disk `0` (`Part 3: 32.89 GB` free, `Part 6: 0.95 GB` System, `Part 7: 93.88 GB` Unknown), and Disk `1` (`Part 2: 569.44 GB` free of `601.12 GB`, `Healthy`, `Wear=0`, `TempC=60`), supplemented by Owner-verified host details recorded in the finalized decision card (`DEC-01` to `DEC-03`: `VirtualBox 7.2.4`, `VMware Workstation 16.2.4`, `Part 6`/`Part 7` confirmed as `Kali Linux`, and `Disk 1, Part 2` confirmed `NOT Dirty`); and (b) Wave 1 Pre-Stage Read-Only Audit on `34934b5` (`2026-12-19T00:13:09+03:00` to `2026-12-19T00:14:09+03:00`: `HEAD` match, `71` commits, `0 0` sync, `116` files, `Decision-Register.md V2.0` `16,933` bytes / `SHA256` match, all `5` new target paths absent, dual-scope `gitleaks v8.30.1` `Exit Code: 0`, working tree untouched). **Transparent Audit Disclosure:** The Wave 1 Pre-Stage script printed `TOTAL_BLOCKING_ISSUES: 1` solely from `ID_CHECK | ADR-P1-003 | RegisterOrADRsHits=1`, verified verbatim via read-only `git grep` as a non-conflicting forward scope-boundary pointer at `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` Line `87`; similarly, informational repo-wide hits for `CHG-P1-001` (`1` hit in `CHG-P0-008:L47`) and `ADR-P1-001` (`5` hits across template/architecture examples and `CHG-P0-008:L49`) confirm **`0` actual blocking conflicts**. |
| **5. Security, Confidentiality & Classification** | Classification remains `Private` (`P0-T009`) across all `6` artifacts. Zero secrets, credentials, PII, email addresses, local workstation drive letters or paths, or deprecated legacy scope identifiers (`DOC-P0-SYS-001` Sec. `2.2`) appear in any staged artifact. Security posture is preserved or strengthened: `ADR-P1-001` and `ADR-P1-002` explicitly prohibit disabling `UEFI`, `Secure Boot`, `TPM 2.0`, `VBSStatus=2`, or `WSL2`; `ADR-P1-002` enforces `Private/Internal Virtual Switches` behind an isolated virtual router with zero direct `External Switch` lab VM attachments; `.githooks/pre-commit` (`100755`) and `.gitignore` remain untouched. |
| **6. Downstream Documents, Risks (`RSK-*`), & `Profile C`** | `Risk-Register.md` (`V2.0`) is strictly untouched under `CHG-P1-001`, preserving `ISO 31000:2018` integrity and zero unverified residual risk reduction (`RSK-P0-009`). Documented numeric caps align directly with `Profile C` (`31.77 GB RAM / 4 GB VRAM`) and active risks: `<= 24 GB RAM` concurrent VM ceiling with `>= 8 GB` host reserve (`RSK-P0-004`, `P1-RSK-05`); `<= 400 GB` VM storage cap with `>= 20%` (`>= 120 GB`) free headroom, `<= 2` active checkpoints per VM, and single-download non-Git `ISO` retention (`RSK-P0-003`); offline USB backup separation retained in `ADR-P0-BACKUP-002` (`RSK-P0-002`). All runtime OS, VM, and NVMe I/O measurements remain truthfully disclosed as deferred (`RSK-P0-009`). |

---

## 5. Pre-Commit Verification and Closure Gates

`CHG-P1-001` may transition from `In Review` to `Approved (Pending Implementation)` (internal) and `Closed` (external) **only** after every gate below passes with deterministic evidence:

1. **Isolated QA Audit (`QA-CHG-P1-001-V1.0`):** Complete independent review in an isolated context (`GOV-P0-PRC-001` Sec. `3.2`) and remediate any blocking findings.
2. **Explicit Owner Approval:** `Mohammed (Owner)` signs off on `CHG-P1-001`, `ADR-P1-001`, `ADR-P1-002`, `ADR-P1-003`, and `Decision-Register.md V3.0`, promoting internal lifecycle metadata from `In Review` to `Approved` (and `CHG-P1-001` to `Approved (Pending Implementation)` per Sec. `7.4`).
3. **Exact Scope & Byte-for-Byte Archive Verification:** Stage strictly the `6` authorized paths in Section `2.1`; verify `00-Governance/Archive/Decision-Register-v2.0.md` matches `16,933` bytes and `SHA256: 510B2334ECC50990636B9E0B76541153D1361581B20DE891A9ECFDAAE98837A9`; verify `0` changes to prohibited Track A baselines, closed Phase 0 baselines, templates, and the `42` existing archive files.
4. **Hygiene & Post-`git add` Security Gates:** Confirm `git diff --cached --check` returns `0`; confirm `70/70` active Markdown files pass `UTF-8` (no BOM), zero `U+FFFD`, zero `NUL`, zero trailing whitespace, and `7-bit ASCII` compliance on authored English files; confirm dual-scope `gitleaks v8.30.1` (`--no-git` and `--log-opts="--no-textconv"`) returns `no leaks found` (`Exit Code: 0`) **after** `git add`.
5. **Hook-Enforced Commit, Push, and USB Bundle Update:** Commit through `.githooks/pre-commit` (`Fail-Closed`), push via `git push origin main` (`0 0` sync, `72` commits), generate and verify the updated `git bundle --all` + `.sha256` sidecar on removable USB (`git bundle verify` `Exit Code: 0`), and record final outputs in the external `CHG-P1-001` Evidence Card before starting Wave 2 (`CHG-P1-002`).

---

## 6. Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Executed live Wave 1 Pre-Stage Read-Only Audit on `34934b5` (`2026-12-19T00:13:09+03:00` to `2026-12-19T00:14:09+03:00`), resolved `ADR-P1-003` forward pointer verbatim, authored `CHG-P1-001`, `ADR-P1-001` to `ADR-P1-003`, and `Decision-Register.md V3.0`, and remediated `OBS-QA-CHG-P1-001-01`, `02`, and `04` pre-commit | `Submitted (Verified)` | `2026-12-19` | `Pending Commit` *(Recorded externally in `CHG-P1-001` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Isolated QA audit of all `6` Wave 1 artifacts against `DOC-P0-TPL-003 V1.2`, `GOV-P0-PRC-001 V1.1`, `GOV-P0-TRN-001 V1.0`, `DEC-01` to `DEC-03`, SSOT separation, and `RSK-P0-009` (`0` Critical/High/Medium, `4` Minor Observations) | `Approved with Minor Observations (7/7 Pass - 0 Critical/High/Medium)` | `2026-12-19` | `QA-CHG-P1-001-V1.0` |
| **Approver** | `Mohammed (Owner)` | Formal Owner approval authorizing Wave 1 promotion and commit under `CHG-P1-001` after isolated QA completion and minor-observation remediation | `Approved` | `2026-12-19` | `Recorded externally in CHG-P1-001 Evidence Card` |

---

## 7. Change Log (`GOV-P0-PRC-001` Sec. `6.4`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-19` | `CHG-P1-001` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Approved Wave 1 Change Record governing `ADR-P1-001`, `ADR-P1-002`, `ADR-P1-003`, byte-for-byte archive `Decision-Register-v2.0.md`, and `Decision-Register.md V3.0` SSOT promotion above closed Track A baseline `34934b5`; remediated `OBS-QA-CHG-P1-001-01` (exact host-audit vs. Owner-verified card attribution), `02` (explicit `upcoming Wave 2` qualification on `ADR-P1-007` references), and `04` (full SHA-256 printout in pre-commit audit), and logged `03` as P1 operational sizing guidance (`>= 8 GB` host reserve priority) without altering `DEC-02`. | Enacts controlled documentary governance for mandatory Pre-VM host readiness (`OTD-P1-001` to `OTD-P1-003`) with zero modification to `Risk-Register.md V2.0`, Track A baselines, closed Phase 0 baselines, templates, or existing archives, and zero live host execution. | `Mohammed (Owner)` / `Approved (Pending Implementation)` (`2026-12-19`) |
