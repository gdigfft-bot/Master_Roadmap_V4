# Architecture Decision Record - ADR-P1-003: Non-Git Secondary NVMe VM Storage Path, Capacity Caps, and SSD Health Monitoring

## 3. ADR Control Metadata

| Field | Recorded Value |
|---|---|
| **ADR Document ID** | `ADR-P1-003` |
| **ADR Title** | Non-Git Secondary NVMe VM Storage Path, Capacity Caps, and SSD Health Monitoring (`OTD-P1-003`) |
| **Source Template** | `DOC-P0-TPL-003` (`V1.2`) *(Section `11` aligned to `GOV-P0-PRC-001` Sec. `6.4` without modifying master template)* |
| **Version** | `V1.0` |
| **Document Lifecycle Status** | `Approved` |
| **Decision Status** | `Accepted` *(Operational equivalent of `Approved` per `GOV-P0-PRC-001` Sec. `5.6`)* |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. `3.2` - `QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Change Reference** | `CHG-P1-001` (`Tier 2 - Major`, `04-Risk-and-Decision-Management/CHG-P1-001-Host-Readiness-ADRs-and-Decision-Register-V3.md`) |
| **Submission Date** | `2026-12-19` |
| **Effective Date** | `2026-12-19` |
| **Related Project / WP / Task** | `P1` / Phase 1 Host Readiness / `OTD-P1-003` (`GOV-P0-TRN-001` Sec. `6`, `REQ-P0-030`, `ADR-P0-BACKUP-002` Line `87`) |
| **Master Index Reference** | `00-Governance/Decision-Register.md` - Row `ADR-P1-003` *(Index sync status: Synced in `REG-P0-DEC-001 V3.0` under `CHG-P1-001`)* |
| **Supersedes / Superseded By** | `None` / `None` *(Complements `ADR-P0-BACKUP-002`, which already closed the backup-location portion of `OTD-P1-003`)* |
| **Repository Path** | `04-Risk-and-Decision-Management/ADRs/ADR-P1-003-Secondary-NVMe-VM-Storage-Path-and-SSD-Monitoring.md` |

---

## 4. Context and Problem Statement

* **Background & Trigger:** `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` `V1.0`, Section `6`, `OTD-P1-003`) requires three host storage readiness determinations before creating the first `P1` VM: (1) live free SSD capacity measurement, (2) SSD SMART/wear health baseline verification, and (3) designation of dedicated non-Git VM-image and independent backup storage locations. Under Track A (`CHG-P0-008`, Commit `34934b5`), **`ADR-P0-BACKUP-002`** formally closed the independent backup-location portion (`GitHub Private` + removable USB `git bundle --all` + `.sha256` sidecars, `Restore Test: Performed - Pass (2026-12-14)`) and explicitly deferred SSD SMART health baseline ratification and VM-image storage assignment to **`ADR-P1-003`** (`ADR-P0-BACKUP-002` Line `87`).
  * **Live Measured Storage & SMART Baseline (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`):**
    * **Physical Disk `0` (`NVMe HFM512GD3JX016N`, `476.94 GB`, `GPT`, `SSD`):** `Health=Healthy`, `Wear=0`, `TempC=60`. OS partition (`Part 3`, `245.05 GB`) has only `32.89 GB` (`13.4%`) free; adjacent data partition (`Part 5`, `131.21 GB`) has `59.89 GB` (`45.6%`) free.
    * **Physical Disk `1` (`NVMe INTEL SSDPEKNU010TZ`, `953.87 GB`, `MBR`, `SSD`):** `Health=Healthy`, `Wear=0`, `TempC=60`. Secondary partition `Part 1` (`352.75 GB` NTFS) has `229.76 GB` (`65.1%`) free; **large secondary partition `Part 2` (`601.12 GB` NTFS)** has **`569.44 GB` (`94.7%`) free** and `Health=Healthy` in the `2026-12-16` read-only audit, with filesystem status **`NOT Dirty`** verified by the Owner's supplemental host check recorded in `DEC-03`.
    * **Physical Disk `2` (`SanDisk Ultra`, `28.64 GB`, `USB`, `Removable`):** `Health=Healthy`, `28.56 GB` (`99.7%`) free - dedicated to offline Git bundles under `ADR-P0-BACKUP-002`.
* **Constraints & Boundaries:**
  * Heavy lab binaries (`*.vhdx`, `*.iso`, `*.vmdk`, `*.ova`, `*.pcap`, DFIR disk/memory images, model weights) are strictly prohibited from Git tracking (`RSK-P0-003`, hardened root `.gitignore` at `7ff3974`).
  * Placing virtual disks on Disk `0, Part 3` (OS partition) would starve `Windows 11 Pro` (`ADR-P1-001`) and accelerate OS volume contention.
  * `NVMe` SSDs require sustained free space (`>= 20%`) for controller wear-leveling and garbage collection, and observed baseline `TempC=60` warrants periodic thermal/health monitoring across heavy lab phases.
* **Decision Drivers:**
  1. Complete `OTD-P1-003` by isolating all `Hyper-V` virtual disks, checkpoints, `ISO` images, and heavy `P3` DFIR evidence strictly outside Git on high-capacity healthy `NVMe` storage.
  2. Enforce explicit capacity, free-headroom, and checkpoint caps to prevent disk exhaustion and SSD write-amplification degradation.
  3. Preserve single-download local `ISO` retention outside Git to control internet data costs (`RSK-P0-003`) while keeping backup governance cleanly separated in `ADR-P0-BACKUP-002`.

---

## 5. Options Considered

| Option ID | Option Description | Key Advantages | Key Trade-offs / Risks | Verdict |
|---|---|---|---|---|
| `OPT-A` | Dedicate an independent non-Git folder hierarchy on the large NTFS partition of secondary physical `NVMe` Disk `1, Part 2` (`601.12 GB` total, `569.44 GB` / `94.7%` free, `Healthy`, `NOT Dirty`) with a `<= 400 GB` usage cap, `>= 20%` (`>= 120 GB`) free headroom, `<= 2` active checkpoints per VM, `Hyper-V` default-path redirection, and periodic `SSD` health checks | High native `NVMe` throughput separated from the Disk `0` OS volume; ample capacity (`569.44 GB` free) accommodating `P1`-`P5` VMs, `ISO` cache, and heavy `P3` DFIR artifacts while preserving `>= 20%` SSD wear-leveling margin; cleanly isolated outside the Git repository root; `Health=Healthy`, `Wear=0`, and `NOT Dirty` verified. | Shares the same physical partition as the Git repository parent volume, requiring strict folder separation outside the repository root and disciplined `git status` / `.gitignore` adherence (`RSK-P0-003`); baseline `TempC=60` requires thermal monitoring during sustained VM I/O. | `Selected` |
| `OPT-B` | Store `Hyper-V` virtual disks and `ISO` images on primary `NVMe` Disk `0` (`Part 3` OS partition or `Part 5` data partition) | Physically separate disk from Disk `1`. | Completely infeasible capacity (`32.89 GB` free on `Part 3`; `59.89 GB` free on `Part 5`); directly conflicts with the `>= 60 GB` OS free-space precondition in `ADR-P1-001` and cannot hold multi-VM lab disks plus `P3` forensic images. | `Rejected` |
| `OPT-C` | Store active `Hyper-V` virtual disks on an external USB storage device | Keeps internal NVMe capacity untouched. | Severe USB I/O latency bottleneck for SIEM indexing (`Wazuh`) and multi-VM boot; high risk of virtual disk corruption upon accidental disconnect; conflicts with keeping removable USB dedicated to offline verified Git bundles (`ADR-P0-BACKUP-002`). | `Rejected` |

---

## 6. Decision and Rationale

* **Selected Decision:** Adopt **`OPT-A`** - allocate a dedicated, independent non-Git directory hierarchy on the **large NTFS partition of the secondary physical `NVMe` drive (`Disk 1, Part 2`, `NVMe INTEL SSDPEKNU010TZ`, `601.12 GB` total, `569.44 GB` / `94.7%` free, `Healthy`, `Wear=0`, `NOT Dirty`)** for all `Hyper-V` virtual hard disks (`VHDX`), `Checkpoints`, `ISO` installers, and heavy `P3` forensic artifacts. Concurrently confirm that the **independent backup-location and restore-verification portion of `OTD-P1-003` remains closed and governed exclusively by `ADR-P0-BACKUP-002`**.
* **Mandatory Preconditions, Numeric Thresholds, and Operational Guardrails:**
  1. **Strict Non-Git Isolation & Functional Layout:** Place the lab storage root completely outside the Git repository root directory and organize it functionally into dedicated subfolders for `Hyper-V VHDX` virtual disks, `Checkpoints`, local `ISO` installers, and heavy `P3` DFIR evidence images. Strictly prohibit tracking any heavy binary file inside Git (`RSK-P0-003`, hardened root `.gitignore`).
  2. **Mandatory `Hyper-V` Path Redirection:** Reconfigure `Hyper-V` default virtual hard disk and virtual machine configuration paths to this independent non-Git directory **prior to creating the first `VM`**. Strictly **prohibit** storing any `VHDX` file on the OS partition (`Disk 0, Part 3`).
  3. **Hard Capacity Cap & SSD Headroom Margin:** Enforce a maximum total lab storage footprint of **`<= 400 GB`** and maintain a continuous mandatory free-space margin of **`>= 20%` (at least `>= 120 GB` free out of `601.12 GB`)** on `Disk 1, Part 2` to protect `NVMe` performance and wear leveling.
  4. **Checkpoint Hygiene & Single-Download `ISO` Retention:** Enforce a hard cap of **`<= 2` active `Checkpoints` per `VM`**, merging or deleting checkpoints promptly upon finishing each lab exercise. Retain downloaded `ISO` files locally inside the non-Git cache folder to prevent repeated internet downloads (`RSK-P0-003`).
  5. **Periodic `SSD` SMART / Thermal Monitoring:** Execute a read-only `SSD` health check (`Health / Wear / TempC`) before each major project milestone (**`P1`**, **`P3`**, and **`P5`**) to track thermal behavior and wear progression against the `2026-12-16` baseline (`Healthy`, `Wear=0`, `TempC=60`).
* **Rationale:** Secondary `NVMe` `Disk 1, Part 2` is the only healthy internal storage volume with sufficient capacity (`569.44 GB` free) and `NVMe` speed to host `P1`-`P5` virtual machines, `ISO` images, and `P3` DFIR artifacts without endangering the OS volume (`Disk 0, Part 3`). Pairing a `<= 400 GB` usage ceiling with a `>= 20%` (`>= 120 GB`) free-space floor, `<= 2` active checkpoints per VM, and milestone `SSD` health checks keeps write amplification and capacity risk tightly bounded, while referencing `ADR-P0-BACKUP-002` preserves strict SSOT separation for repository backup continuity.

---

## 7. Expected Outcome and Consequences

* **Positive Outcomes:**
  * Closes the remaining storage-allocation and `SSD` health baseline scope of `OTD-P1-003` (completing `OTD-P1-003` jointly with `ADR-P0-BACKUP-002`).
  * Protects the Disk `0` OS volume (`ADR-P1-001`) from `VHDX` bloat and isolates lab I/O onto the secondary `NVMe` drive.
  * Prevents runaway snapshot growth (`<= 2` checkpoints per VM) and enforces `>= 120 GB` (`>= 20%`) free SSD headroom while avoiding redundant `ISO` downloads (`RSK-P0-003`).
* **Negative Consequences / Limitations:**
  * VM images, checkpoints, `ISO` files, and heavy `P3` forensic images reside on local `NVMe` storage outside Git and outside the `28.64 GB` removable USB Git-bundle drive (`ADR-P0-BACKUP-002`); rebuildability of lab VMs relies on version-controlled configuration/scripts in Git plus locally cached `ISO` files rather than off-device VM disk replication.
  * Requires manual discipline to verify `Hyper-V` path redirection before first VM creation and to run milestone `SSD` checks (`P1`, `P3`, `P5`).
* **Deferred Empirical Measurements (`RSK-P0-009` Disclosure):**
  * **Zero folders have been provisioned, zero `Hyper-V` default paths have been modified, and zero `ISO` or `VHDX` files have been downloaded or created under `CHG-P1-001`.**
  * Actual `NVMe` operating temperature (`TempC`), sustained write rate, and live `I/O` latency under active `VM` workloads are explicitly **deferred** until `P1` lab operation and must be recorded during `P1` runtime verification.
* **Affected Documents, Projects, and Risks:**
  * **Documents:** `00-Governance/Decision-Register.md` (`REG-P0-DEC-001` `V3.0` SSOT index row), `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` Sec. `6`, `OTD-P1-003`), `ADR-P0-BACKUP-002` (complementary backup boundary at Line `87`), `ADR-P1-002` (`Hyper-V` storage target), and upcoming Wave 2 `ADR-P1-004` (`Wazuh` `60-80 GB` `VHDX` allocation inside this ceiling) and `ADR-P1-006` (non-Git `Ollama` weights at `P5` readiness).
  * **Projects:** Non-Git storage governance for `P1`, `P2`, `P3`, `P4`, `P5`, and `FLG`.
  * **Linked Risks:** `RSK-P0-002` (backup separation in `ADR-P0-BACKUP-002`), `RSK-P0-003` (non-Git heavy binary isolation and single-download `ISO` retention; note `Risk-Register.md V2.0` explicitly preserves `RSK-P0-003` at `Monitoring 6 Medium` without premature reduction), `RSK-P0-004` / `P3-RSK-08` (storage headroom for VMs and DFIR images), and `RSK-P0-009` (deferred `NVMe` load measurements). No residual risk score in `Risk-Register.md` (`V2.0`) is modified by this ADR.

---

## 8. Reassessment Conditions and Sunset Criteria

| Trigger Type | Condition / Threshold | Scheduled Review Milestone / Task | Action Required Upon Trigger |
|---|---|---|---|
| **Capacity / Headroom Trigger** | Lab storage folder approaches `400 GB` (`>= 360 GB` warning) OR free space on `Disk 1, Part 2` drops toward `< 20%` (`< 120 GB`) | Continuous Pre-Lab Check & Milestone Reviews (`P1`, `P3`, `P5`) | Pause new VM/artifact creation; merge/delete stale checkpoints (`<= 2` per VM), purge superseded lab exports, or archive inactive VMs before continuing. |
| **SSD Health / Thermal Trigger** | Periodic SMART check reports `Health != Healthy`, rapid `Wear` increase, `ReadErr`/`WriteErr > 0`, or sustained thermal throttling under `P1`/`P3` load (baseline `TempC=60`) | Pre-`P1`, Pre-`P3`, and Pre-`P5` Health Audits | Pause heavy disk I/O; execute immediate `ADR-P0-BACKUP-002` repository bundle backup; inspect cooling/airflow and escalate hardware replacement risk in `Risk-Register.md`. |
| **Git Hygiene Trigger** | Any heavy lab binary (`*.vhdx`, `*.iso`, `*.pcap`, `*.ova`) appears inside `git status` or repository working tree | Every Pre-Commit Inspection (`RSK-P0-003`) | Relocate file immediately into the non-Git lab storage folder and verify `.gitignore` coverage before staging or committing. |

---

## 9. Implementation Actions and Ownership

| Action ID | Required Action | Owner | Target Date (`YYYY-MM-DD`) | Verification Evidence / Status |
|---|---|---|---|---|
| `ACT-P1-003-01` | Index `ADR-P1-003` via one SSOT summary row in `00-Governance/Decision-Register.md` (`V3.0`) under `CHG-P1-001` | `Mohammed (Owner)` | `2026-12-19` | `Synced (Verified in 00-Governance/Decision-Register.md V3.0 under CHG-P1-001)` |
| `ACT-P1-003-02` | Create the non-Git lab storage directory hierarchy (`VHDX`, `Checkpoints`, `ISO`, `P3-DFIR`) on `Disk 1, Part 2` completely outside the Git repository root after `CHG-P1-001` approval | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred to Manual Host Readiness)` |
| `ACT-P1-003-03` | Redirect `Hyper-V` default virtual hard disk and virtual machine paths to the non-Git directory prior to creating the first VM and verify zero `VHDX` files on `Disk 0, Part 3` | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred to Manual Host Readiness)` |
| `ACT-P1-003-04` | Execute milestone `SSD` health checks (`Health / Wear / TempC`) before `P1`, `P3`, and `P5`, and record live `NVMe` temperature, write rate, and `I/O` behavior under active `P1` VM load | `Mohammed (Owner)` | `TBD (P1 / P3 / P5 Milestones)` | `Not Started (Deferred Measurement - RSK-P0-009)` |

---

## 10. Instance Security Check and Sign-Off

* [x] Permanent unique `ADR-P1-003` ID assigned and verified non-conflicting with `00-Governance/Decision-Register.md` and `04-Risk-and-Decision-Management/ADRs/` (only pre-existing reference in `ADRs/` is the complementary scope-boundary pointer at `ADR-P0-BACKUP-002` Line `87`).
* [x] All `[REQUIRED]` sections (`3` through `11`) completed factually in alignment with `DOC-P0-TPL-003` (`V1.2`) and `GOV-P0-PRC-001` (`V1.1`).
* [x] Zero secrets, credentials, production data, PII, local workstation drive letters/paths, or deprecated legacy scope identifiers appear in this record (`P0-T009`).
* [ ] Dual-scope `gitleaks v8.30.1` scan (`ADR-P0-SEC-001` via external `GITLEAKS_BIN` outside repository tracking) and `.githooks/pre-commit` executed post-`git add` prior to commit: `Pending` *(Baseline `34934b5` verified `Pass` at `2026-12-19T00:13:10+03:00` to `2026-12-19T00:14:09+03:00`, `Exit Code: 0`; final post-`git add` scan timestamp recorded externally in `CHG-P1-001` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)*.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | `Submitted (Verified)` | `2026-12-19` | `Pending Commit` *(Recorded externally in `CHG-P1-001` Evidence Card)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | `Approved with Minor Observations (7/7 Pass)` | `2026-12-19` | `QA-CHG-P1-001-V1.0` |
| **Approver** | `Mohammed (Owner)` | `Approved` | `2026-12-19` | `Recorded externally in CHG-P1-001 Evidence Card` |

---

## 11. Instance Change Log (`GOV-P0-PRC-001` Sec. `6.4`)

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-19` | `CHG-P1-001` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Initial approved detailed ADR `ADR-P1-003` codifying Owner decision `DEC-03` (`OTD-P1-003`): designating an independent non-Git lab storage folder on secondary `NVMe` `Disk 1, Part 2` (`569.44 GB` free of `601.12 GB`, `Healthy`, `Wear=0`, `NOT Dirty`) with `<= 400 GB` usage cap, `>= 20%` (`>= 120 GB`) free headroom, `<= 2` active checkpoints per VM, `Hyper-V` default-path redirection, milestone `SSD` health monitoring (`P1`/`P3`/`P5`), and formal confirmation that the backup-location portion of `OTD-P1-003` remains closed under `ADR-P0-BACKUP-002`; remediated `OBS-QA-CHG-P1-001-01` pre-commit. | Enacts non-Git VM storage isolation and SSD capacity/health governance prior to first VM creation; zero folders created, zero `Hyper-V` paths changed, and zero `ISO` downloads executed under `CHG-P1-001`; live `NVMe` thermal and `I/O` measurements truthfully deferred (`RSK-P0-009`). | `Mohammed (Owner)` / `Approved` (`2026-12-19`) |
