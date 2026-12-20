# Architecture Decision Record - ADR-P1-001: Controlled Windows 11 Pro In-Place Upgrade and Kali Linux Dual-Boot Removal

## 3. ADR Control Metadata

| Field | Recorded Value |
|---|---|
| **ADR Document ID** | `ADR-P1-001` |
| **ADR Title** | Controlled Windows 11 Pro In-Place Upgrade and Kali Linux Dual-Boot Removal (`OTD-P1-001`) |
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
| **Related Project / WP / Task** | `P1` / Phase 1 Host Readiness / `OTD-P1-001` (`GOV-P0-TRN-001` Sec. `6`, `REQ-P0-030`) |
| **Master Index Reference** | `00-Governance/Decision-Register.md` - Row `ADR-P1-001` *(Index sync status: Synced in `REG-P0-DEC-001 V3.0` under `CHG-P1-001`)* |
| **Supersedes / Superseded By** | `None` / `None` |
| **Repository Path** | `04-Risk-and-Decision-Management/ADRs/ADR-P1-001-Windows-11-Pro-Upgrade-and-Kali-Dual-Boot-Removal.md` |

---

## 4. Context and Problem Statement

* **Background & Trigger:** `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` `V1.0`, Section `6`, `OTD-P1-001`) requires resolving the host workstation operating system lifecycle path (`Windows 10 End-of-Support`) and `Kali Linux` dual-boot compatibility prior to hypervisor standardization and first `P1` VM creation. Live read-only host diagnostics executed on `2026-12-16` (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`) verified the current workstation baseline:
  * **Host OS:** `Microsoft Windows 10 Pro` `22H2` (`10.0.19045`, `Build=19045`, `UBR=6466`, `64-bit`) - past mainstream support (`EOS`).
  * **Hardware & Security Readiness:** `11th Gen Intel Core i7-11800H` (`2.30 GHz`, `8` Cores, `16` Logical Processors), `31.77 GB RAM`, `UEFI` firmware, `SecureBootEnabled=True`, `TPM 2.0` (`Present=True`, `Ready=True`, `Enabled=True`, `SpecVersion=2.0, 0, 1.38`), and `VBSStatus=2` active.
  * **Disk `0` Partition Layout (`NVMe HFM512GD3JX016N`, `476.94 GB`, `GPT`, `Healthy`, `Wear=0`):** `Part 1` Windows EFI (`0.10 GB`), `Part 2` MSR (`0.02 GB`), `Part 3` Windows OS (`245.05 GB` NTFS with only `32.89 GB` / `13.4%` free), `Part 4` Recovery (`0.57 GB` NTFS), `Part 5` adjacent data partition (`131.21 GB` NTFS, `59.89 GB` free), `Part 6` (`0.95 GB` FAT32 System) and `Part 7` (`93.88 GB` Unknown) in the `2026-12-16` read-only audit (verified by the Owner as `Kali Linux` EFI and root partitions in `DEC-01`), and `Part 8` basic volume (`5.16 GB` NTFS).
* **Constraints & Boundaries:**
  * Host security baseline (`UEFI`, `Secure Boot`, `TPM 2.0`, `VBSStatus=2`) must not be weakened.
  * High internet data cost (`RSK-P0-003`) requires minimizing large downloads and avoiding full workstation rebuild re-downloads.
  * Repository continuity is governed by `ADR-P0-BACKUP-002` (`GitHub Private` + independent removable USB `git bundle --all` + `.sha256` sidecars), requiring physical disconnect of backup media during destructive partition edits and OS upgrades.
  * Strictly zero OS upgrade or partition deletion actions may execute during `CHG-P1-001` documentation authoring.
* **Decision Drivers:**
  1. Eliminate `Windows 10 Pro 22H2 (EOS)` security-update exposure before building Phase 1+ technical labs.
  2. Simplify host disk and bootloader management by removing redundant bare-metal `Kali Linux Dual-Boot` (since attacker/scanning workloads in `P1`-`P4` run inside isolated `Hyper-V` virtual machines under `ADR-P1-002` and upcoming Wave 2 `ADR-P1-007` (`OTD-P1-007`)).
  3. Preserve existing workstation configuration, avoid high-risk partition shifting on Disk `0`, and control internet bandwidth expenditure (`RSK-P0-003`).

---

## 5. Options Considered

| Option ID | Option Description | Key Advantages | Key Trade-offs / Risks | Verdict |
|---|---|---|---|---|
| `OPT-A` | Controlled `In-Place Upgrade` to `Windows 11 Pro` paired with manual removal of `Kali Linux Dual-Boot` (`Disk 0, Part 6` and `Part 7`) under strict free-space (`>= 60 GB`), no-partition-shifting, and offline backup disconnect preconditions | Moves host onto a supported `Windows 11 Pro` security baseline; native compatibility with `UEFI`, `Secure Boot`, `TPM 2.0`, `VBSStatus=2`, and `Hyper-V`; eliminates dual-boot bootloader/firmware conflicts; preserves installed governance toolchain and avoids full OS reinstall bandwidth costs. | Requires freeing `>= 27.11 GB` on the OS partition (`Part 3`) to reach `>= 60 GB` free before upgrade; temporary `Windows.old` footprint during the `7-10` day verification window; requires disciplined manual execution of partition removal without shifting adjacent partitions. | `Selected` |
| `OPT-B` | Retain `Windows 10 Pro 22H2` via Extended Security Updates (`ESU`) and keep bare-metal `Kali Linux Dual-Boot` | Zero immediate OS upgrade disruption or free-space preparation on Disk `0, Part 3`. | Carries ongoing `EOS`/`ESU` enrollment/cost/expiry overhead; retains unnecessary dual-boot bootloader complexity and `94.83 GB` fragmented Linux space on Disk `0`; bare-metal Kali cannot safely participate in isolated `Hyper-V` virtual switches alongside target VMs. | `Rejected` |
| `OPT-C` | Clean wipe-and-install of `Windows 11 Pro` on Disk `0` | Cleanest initial OS partition state and contiguous Disk `0` layout. | Highest operational disruption; requires re-downloading workstation applications and drivers under high internet data cost (`RSK-P0-003`); elevates risk of accidental loss of local workstation data on Disk `0, Part 5`. | `Rejected` |

---

## 6. Decision and Rationale

* **Selected Decision:** Adopt **`OPT-A`** - perform a controlled `In-Place Upgrade` from `Windows 10 Pro 22H2` to `Windows 11 Pro` and remove the `Kali Linux Dual-Boot` installation from physical Disk `0`. This decision is ratified first in documentation via `ADR-P1-001` under `CHG-P1-001`; all manual upgrade and partition-removal steps execute strictly after approval and prior to creating the first `P1` virtual machine.
* **Mandatory Preconditions, Numeric Thresholds, and Operational Guardrails:**
  1. **OS Partition Free-Space Precondition:** Increase free capacity on the Windows OS partition (`Disk 0, Part 3`, currently measured at `32.89 GB` / `13.4%` free out of `245.05 GB`) to a mandatory minimum of **`>= 60 GB` free** before initiating the `Windows 11 Pro` upgrade.
  2. **Safe Kali Dual-Boot Removal (`No Partition Shifting`):** Verify beforehand that no needed user data exists on the `Kali Linux` installation; delete only the Kali boot and root partitions (`Disk 0, Part 6: 0.95 GB` FAT32 and `Disk 0, Part 7: 93.88 GB` Unknown) strictly **without partition shifting (`No Partition Shifting`)**; do **not** modify Windows EFI (`Part 1`), Windows Recovery (`Part 4`), or the adjacent NTFS data partition (`Part 5`); clean any residual UEFI/firmware boot entry referencing Kali if present.
  3. **Offline Backup Protection & Single-Download Policy:** Verify the latest `git bundle --all` + `.sha256` snapshot exists on the independent removable USB drive (`ADR-P0-BACKUP-002`) and **physically disconnect the USB drive** before running OS upgrade or Disk `0` partition changes. Download the `Windows 11 Pro` installation image/package **once only** and store it locally outside the Git repository (`RSK-P0-003`).
  4. **Zero Security Downgrade:** Keep `UEFI`, `Secure Boot`, `TPM 2.0`, and `VBSStatus=2` enabled throughout and after the upgrade.
  5. **Post-Upgrade Cleanup Gate:** Remove the `Windows.old` rollback directory after a short stability verification window (`7-10` days) and before creating the first `P1` VM.
* **Rationale:** Live host diagnostics confirm the workstation already satisfies every `Windows 11 Pro` hardware and firmware prerequisite (`i7-11800H`, `31.77 GB RAM`, `UEFI`, `Secure Boot`, `TPM 2.0`, `VBSStatus=2`). An in-place upgrade resolves `Windows 10 EOS` exposure with minimum bandwidth cost (`RSK-P0-003`), while removing bare-metal `Kali Linux` without shifting adjacent partitions eliminates bootloader interference without endangering Windows EFI, Recovery, or data partitions. Security testing tools will execute cleanly inside isolated `Hyper-V` VMs under `ADR-P1-002` and upcoming Wave 2 `ADR-P1-007` (`OTD-P1-007`).

---

## 7. Expected Outcome and Consequences

* **Positive Outcomes:**
  * Restores an actively supported `Windows 11 Pro` host security baseline with intact `UEFI`, `Secure Boot`, `TPM 2.0`, and `VBSStatus=2`.
  * Eliminates dual-boot partition and bootloader complexity on Disk `0` and reclaims `94.83 GB` (`Part 6` + `Part 7`) as unallocated space without partition-shift risk.
  * Aligns the host OS cleanly with `Microsoft Hyper-V` (`ADR-P1-002`) and `WSL2` prior to Phase 1+ lab builds.
* **Negative Consequences / Limitations:**
  * Requires manual pre-upgrade housekeeping on `Disk 0, Part 3` to free at least `27.11 GB` (`32.89 GB` -> `>= 60 GB`) prior to running the upgrade.
  * Introduces a `7-10` day post-upgrade stability observation window before deleting `Windows.old` and creating the first `VM`.
  * Bare-metal Kali Linux will no longer be directly bootable; any Linux security-tooling environment will run strictly as an isolated lab VM under `Hyper-V`.
* **Deferred Empirical Measurements (`RSK-P0-009` Disclosure):**
  * **Zero OS upgrade or partition-modification actions have been executed under `CHG-P1-001`.**
  * Actual post-upgrade `Windows 11 Pro` stability, idle host RAM consumption, OS free-space balance after `Windows.old` cleanup, and post-upgrade verification of `UEFI / Secure Boot / TPM 2.0 / VBSStatus=2` are explicitly **deferred** until manual upgrade completion and must be verified before creating the first `VM`.
* **Affected Documents, Projects, and Risks:**
  * **Documents:** `00-Governance/Decision-Register.md` (`REG-P0-DEC-001` `V3.0` SSOT index row), `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` Sec. `6`, `OTD-P1-001`), and `ADR-P1-002` (host OS dependency for `Hyper-V`).
  * **Projects:** Host readiness prerequisite for `P1` through `P5` and `FLG`.
  * **Linked Risks:** `RSK-P0-002` (backup protection via `ADR-P0-BACKUP-002`), `RSK-P0-003` (single `Windows 11` download retained outside Git), `RSK-P0-004` (`Profile C` host RAM headroom), and `RSK-P0-009` (deferred post-upgrade verification truthfulness). No residual risk score in `Risk-Register.md` (`V2.0`) is modified by this ADR.

---

## 8. Reassessment Conditions and Sunset Criteria

| Trigger Type | Condition / Threshold | Scheduled Review Milestone / Task | Action Required Upon Trigger |
|---|---|---|---|
| **Pre-Upgrade Capacity Trigger** | Unable to achieve `>= 60 GB` free space on `Disk 0, Part 3` without compromising essential workstation data | Pre-Upgrade Readiness Check (Phase 1) | Halt in-place upgrade; evaluate safe data relocation to secondary storage before re-attempting, or open a `Tier 2` `CHG-P1-*` reassessment. |
| **Post-Upgrade Stability / Security Trigger** | Post-upgrade `Windows 11 Pro` exhibits instability within `7-10` days, disables `Secure Boot` / `TPM 2.0` / `VBSStatus=2`, or elevates idle host RAM beyond safe margin for `ADR-P1-002` (`>= 8 GB` host reserve) | Post-Upgrade Verification Gate (before first `P1` VM) | Roll back via `Windows.old` within the `7-10` day window or remediate driver/security posture; document verified outcome before unlocking VM creation. |
| **Bootloader / Partition Integrity Trigger** | Unexpected UEFI boot error or Disk `0` partition anomaly detected during pre-removal inspection | Pre-Removal Disk `0` Audit (Phase 1) | Abort Kali partition deletion immediately; inspect UEFI boot entries and partition table read-only before taking corrective action. |

---

## 9. Implementation Actions and Ownership

| Action ID | Required Action | Owner | Target Date (`YYYY-MM-DD`) | Verification Evidence / Status |
|---|---|---|---|---|
| `ACT-P1-001-01` | Index `ADR-P1-001` via one SSOT summary row in `00-Governance/Decision-Register.md` (`V3.0`) under `CHG-P1-001` | `Mohammed (Owner)` | `2026-12-19` | `Synced (Verified in 00-Governance/Decision-Register.md V3.0 under CHG-P1-001)` |
| `ACT-P1-001-02` | Confirm latest verified `git bundle --all` + `.sha256` on removable USB (`ADR-P0-BACKUP-002`), physically disconnect USB drive, and clear `Disk 0, Part 3` to `>= 60 GB` free | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred to Manual Host Readiness)` |
| `ACT-P1-001-03` | Verify zero needed data on Kali, delete `Disk 0, Part 6` (`0.95 GB`) and `Part 7` (`93.88 GB`) strictly without partition shifting (`Part 1`/`4`/`5` untouched), and clean any residual Kali boot entry | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred to Manual Host Readiness)` |
| `ACT-P1-001-04` | Download `Windows 11 Pro` media once outside Git, execute controlled in-place upgrade, verify `UEFI / Secure Boot / TPM 2.0 / VBSStatus=2` and idle RAM, and remove `Windows.old` after `7-10` day stability window prior to first VM | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred Measurement - RSK-P0-009)` |

---

## 10. Instance Security Check and Sign-Off

* [x] Permanent unique `ADR-P1-001` ID assigned and verified non-conflicting with `00-Governance/Decision-Register.md` and `04-Risk-and-Decision-Management/ADRs/`.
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
| `V1.0` | `2026-12-19` | `CHG-P1-001` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Initial approved detailed ADR `ADR-P1-001` codifying Owner decision `DEC-01` (`OTD-P1-001`): controlled `Windows 11 Pro` in-place upgrade and `Kali Linux Dual-Boot` removal (`Disk 0, Part 6` & `Part 7`) with `>= 60 GB` free-space precondition, no partition shifting, offline USB disconnect, single-download retention outside Git, `UEFI/Secure Boot/TPM 2.0/VBSStatus=2` preservation, and `7-10` day `Windows.old` cleanup gate; remediated `OBS-QA-CHG-P1-001-01` and `02` pre-commit. | Enacts host OS readiness decision prior to manual upgrade and first `P1` VM creation; zero live OS/partition edits performed under `CHG-P1-001`; post-upgrade stability and idle RAM verification truthfully deferred (`RSK-P0-009`). | `Mohammed (Owner)` / `Approved` (`2026-12-19`) |
