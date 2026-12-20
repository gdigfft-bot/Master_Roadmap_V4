# Architecture Decision Record - ADR-P1-002: Microsoft Hyper-V as Sole Primary Hypervisor with Isolated Virtual Router

## 3. ADR Control Metadata

| Field | Recorded Value |
|---|---|
| **ADR Document ID** | `ADR-P1-002` |
| **ADR Title** | Microsoft Hyper-V as Sole Primary Hypervisor with Isolated Virtual Router (`OTD-P1-002`) |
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
| **Related Project / WP / Task** | `P1` / Phase 1 Host Readiness / `OTD-P1-002` (`GOV-P0-TRN-001` Sec. `6`, `REQ-P0-030`) |
| **Master Index Reference** | `00-Governance/Decision-Register.md` - Row `ADR-P1-002` *(Index sync status: Synced in `REG-P0-DEC-001 V3.0` under `CHG-P1-001`)* |
| **Supersedes / Superseded By** | `None` / `None` |
| **Repository Path** | `04-Risk-and-Decision-Management/ADRs/ADR-P1-002-Hyper-V-Primary-Hypervisor-and-Isolated-Virtual-Router.md` |

---

## 4. Context and Problem Statement

* **Background & Trigger:** `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` `V1.0`, Section `6`, `OTD-P1-002`) mandates selecting a single primary Hypervisor compatible with the host OS, `32 GB RAM` (`Profile C`), and `P1`-`P4` isolated networking requirements before creating the first `P1` virtual machine. Live read-only host diagnostics (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`) revealed three virtualization platforms concurrently present on the workstation:
  * **Windows Native Virtualization Active:** `HYPERVISOR_PRESENT=True`, `VBSStatus=2` (`Device Guard / VBS` enabled), `Microsoft-Hyper-V-All = Enabled`, `Microsoft-Hyper-V = Enabled`, `VirtualMachinePlatform = Enabled`, `Microsoft-Windows-Subsystem-Linux = Enabled`, and `WSL_EXE_FOUND=True`.
  * **Conflicting Type-2 Hypervisors Installed:** The `2026-12-16` read-only audit confirmed `VIRTUALBOX_INSTALLED=True` and `VMWARE_INSTALLED=True`, with exact installed versions verified by the Owner in `DEC-02` as `VirtualBox 7.2.4` and `VMware Workstation 16.2.4`.
  * **Host Compute & Memory Envelope:** `i7-11800H` (`8` Cores / `16` Logical Processors), `31.77 GB` total physical RAM, `UEFI` + `Secure Boot` + `TPM 2.0`.
* **Constraints & Boundaries:**
  * Running multiple virtualization platforms concurrently introduces virtual network adapter (`vNIC`) and kernel driver conflicts and degrades stability under `VBSStatus=2`.
  * Disabling `VBSStatus=2`, `Secure Boot`, `TPM 2.0`, or `WSL2` to accommodate legacy Type-2 hypervisors is strictly unacceptable from a host-security and developer-workflow standpoint.
  * Total concurrent VM memory must fit safely within `31.77 GB` physical RAM under staggered workload execution (`Staggered Profiles A-D` per `GOV-P0-TRN-001` Sec. `5`).
  * Lab virtual machines in `P1`-`P4` must remain strictly network-isolated from the host LAN and unauthorized networks (`P1-SOC-Lab-SIEM-Charter.md` Sec. `5.3`, `P1-RSK-07`, and `OTD-P1-007`).
* **Decision Drivers:**
  1. Native Type-1 hypervisor compatibility with `Windows 11 Pro` (`ADR-P1-001`), `VBSStatus=2`, `Secure Boot`, `TPM 2.0`, and `WSL2`.
  2. Deterministic network segmentation and egress isolation across `P1`-`P4` labs via `Private/Internal Virtual Switches` and an isolated `Virtual Router VM`.
  3. Predictable RAM allocation within `Profile C` (`31.77 GB RAM`) and single-platform operational simplicity.

---

## 5. Options Considered

| Option ID | Option Description | Key Advantages | Key Trade-offs / Risks | Verdict |
|---|---|---|---|---|
| `OPT-A` | Standardize on `Microsoft Hyper-V` as the sole primary Hypervisor, pair it with an isolated `Virtual Router VM` on `Private/Internal Virtual Switches`, and uninstall `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` | Native Type-1 virtualization already enabled on the host; full compatibility with `VBSStatus=2`, `Secure Boot`, `TPM 2.0`, `WSL2`, and `Windows 11 Pro`; eliminates third-party hypervisor driver and vNIC conflicts; clean `Private/Internal` switch isolation governed by a dedicated `Virtual Router VM`. | Requires manually uninstalling `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` post-approval; requires deploying and configuring one lightweight `Virtual Router VM` for inter-subnet routing and firewalling (which consumes a small portion of the `<= 24 GB` VM memory budget). | `Selected` |
| `OPT-B` | Standardize on `VMware Workstation 16.2.4` or `VirtualBox 7.2.4` as primary Type-2 Hypervisor | Familiar GUI networking presets for desktop labs. | Severe compatibility and performance degradation under `VBSStatus=2` and `WSL2`; `VMware Workstation 16.2.4` is an older release line; achieving native Type-2 speed typically pressures operators to disable `VBS`/`Hyper-V`, weakening host security and breaking `WSL2`. | `Rejected` |
| `OPT-C` | Retain all three installed hypervisors (`Hyper-V`, `VirtualBox 7.2.4`, `VMware Workstation 16.2.4`) simultaneously | Avoids uninstalling existing software. | Directly violates the `OTD-P1-002` single-hypervisor requirement; sustains virtual switch/driver conflict risk, inconsistent VM formats, and fragmented storage/network governance. | `Rejected` |

---

## 6. Decision and Rationale

* **Selected Decision:** Adopt **`OPT-A`** - standardize on **`Microsoft Hyper-V`** as the **sole primary Hypervisor** for all `Master Roadmap V2.0` labs, paired with an **isolated `Virtual Router VM`** to control and segment lab networks. This decision is codified first in `ADR-P1-002` under `CHG-P1-001`; all software uninstallations, virtual switch configurations, and VM builds execute manually after formal approval.
* **Mandatory Preconditions, Numeric Thresholds, and Operational Guardrails:**
  1. **Removal of Conflicting Hypervisors:** Manually uninstall both **`VirtualBox 7.2.4`** and **`VMware Workstation 16.2.4`** after `ADR-P1-002` approval (and prior to configuring lab virtual switches or creating the first `VM`) to eliminate virtual network adapter and kernel driver conflicts.
  2. **Zero Security or `WSL2` Downgrade:** Maintain `VBSStatus=2`, `Secure Boot`, `TPM 2.0`, and `WSL2` enabled without modification.
  3. **Memory Ceiling & Host Reserve (`Profile C`):** Enforce a strict maximum aggregate memory ceiling of **`<= 24 GB RAM`** across all simultaneously active VMs (including the `Virtual Router VM`), preserving a mandatory minimum host OS reserve of **`>= 8 GB RAM`** out of `31.77 GB` total physical RAM under staggered operation (`Staggered Profiles A-D`).
  4. **Static Memory Allocation for Core Infrastructure:** Configure **`Static Memory`** (Dynamic Memory disabled) for the `Virtual Router VM` and the SIEM server (`Wazuh`) to guarantee deterministic routing and indexing stability.
  5. **Strict Virtual Switch Isolation:** Construct all lab networks exclusively on **`Private/Internal Virtual Switches`** behind the `Virtual Router VM`. Strictly **prohibit** attaching any lab `VM` directly to an `External Switch`.
  6. **Single-Download Bandwidth Control:** Download the `Virtual Router VM` installation image **once only** and store it locally outside the Git repository (`RSK-P0-003`, storage path governed by `ADR-P1-003`).
* **Rationale:** `Microsoft Hyper-V` is already enabled as a native Windows Type-1 hypervisor fully compatible with `VBSStatus=2` and `WSL2`. Consolidating onto `Hyper-V` removes multi-hypervisor driver contention without weakening host security, while introducing a dedicated `Virtual Router VM` over `Private/Internal Virtual Switches` provides auditable firewalling and multi-subnet isolation required by `P1`-`P4` (detailed subnetting and allowlists codified in Wave 2 `ADR-P1-007`).

---

## 7. Expected Outcome and Consequences

* **Positive Outcomes:**
  * Single unified virtualization platform (`VHDX`, native `Hyper-V Checkpoints`, PowerShell automation support) compatible with `Windows 11 Pro`, `VBSStatus=2`, and `WSL2`.
  * Clean host network stack after removing `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` virtual adapters and drivers.
  * Enforceable network isolation preventing accidental lab-to-LAN exposure (`P1-RSK-07`), with predictable `<= 24 GB` VM memory budgeting protecting host responsiveness (`>= 8 GB` reserve).
* **Negative Consequences / Limitations:**
  * Pre-existing `.ova`/`.vmdk` lab images (if ever considered) cannot run natively without conversion or using clean `ISO` builds on `VHDX`.
  * The `Virtual Router VM` adds a lightweight permanent control-plane VM whenever segmented lab topologies are running, slightly reducing remaining RAM headroom inside the `<= 24 GB` concurrent cap.
* **Deferred Empirical Measurements (`RSK-P0-009` Disclosure):**
  * **Zero hypervisor uninstallations, virtual switch creations, or VM deployments have been executed under `CHG-P1-001`.**
  * Actual runtime `RAM/CPU` consumption and `Hyper-V Checkpoint` performance for lab VMs and the `Virtual Router VM` are explicitly **deferred** until first `VM` startup in `P1` and must be measured empirically during lab build.
* **Affected Documents, Projects, and Risks:**
  * **Documents:** `00-Governance/Decision-Register.md` (`REG-P0-DEC-001` `V3.0` SSOT index row), `05-Evidence-and-Quality/Phase-0-Closure-Handoff.md` (`GOV-P0-TRN-001` Sec. `5` & `6`, `OTD-P1-002`), `ADR-P1-003` (`Hyper-V` storage path redirection), and upcoming Wave 2 `ADR-P1-004` (`Wazuh` on `Hyper-V`) and `ADR-P1-007` (three isolated subnets behind the `Virtual Router VM`).
  * **Projects:** Core virtualization foundation for `P1`, `P2`, `P3`, `P4`, and `FLG` (shut down during `P5` isolated runtime `Profile C`).
  * **Linked Risks:** `RSK-P0-003` (single router image download stored outside Git), `RSK-P0-004` / `P1-RSK-05` (`<= 24 GB` VM cap / `>= 8 GB` host reserve), `P1-RSK-07` (strict switch isolation), and `RSK-P0-009` (deferred runtime performance measurement truthfulness). No residual risk score in `Risk-Register.md` (`V2.0`) is modified by this ADR.

---

## 8. Reassessment Conditions and Sunset Criteria

| Trigger Type | Condition / Threshold | Scheduled Review Milestone / Task | Action Required Upon Trigger |
|---|---|---|---|
| **Memory Capacity Trigger** | Combined measured RAM usage of active `Virtual Router VM` + SIEM + target endpoints exceeds `24 GB RAM` or drives host free RAM below `8 GB` | First `P1` Multi-VM Startup & `P2`/`P4` Topology Tests | Tighten staggered execution (`Profiles A-D`) or downsize non-critical endpoint VMs; log findings and reassess via `Tier 2` `CHG-P1-*` if design caps cannot be met. |
| **Virtualization Compatibility Trigger** | Uninstalling `VirtualBox 7.2.4` / `VMware Workstation 16.2.4` leaves residual network filter drivers or breaks `Hyper-V` virtual switch creation | Pre-VM Host Readiness Verification (Phase 1) | Perform clean driver/vNIC verification and reboot validation before creating any lab switch or VM. |
| **Isolation / Security Trigger** | Any lab VM is observed with unintended host-LAN or internet reachability when default-isolated | `P1` Network Build & Pre-`P4` Negative Isolation Test (upcoming Wave 2 `ADR-P1-007` / `OTD-P1-007`) | Halt lab testing immediately; audit `Hyper-V` switch bindings and `Virtual Router VM` firewall rules before resuming. |

---

## 9. Implementation Actions and Ownership

| Action ID | Required Action | Owner | Target Date (`YYYY-MM-DD`) | Verification Evidence / Status |
|---|---|---|---|---|
| `ACT-P1-002-01` | Index `ADR-P1-002` via one SSOT summary row in `00-Governance/Decision-Register.md` (`V3.0`) under `CHG-P1-001` | `Mohammed (Owner)` | `2026-12-19` | `Synced (Verified in 00-Governance/Decision-Register.md V3.0 under CHG-P1-001)` |
| `ACT-P1-002-02` | Manually uninstall `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` after `ADR-P1-002` approval and verify clean host network adapters with `VBSStatus=2`, `Secure Boot`, `TPM 2.0`, and `WSL2` intact | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 Pre-VM)` | `Not Started (Deferred to Manual Host Readiness)` |
| `ACT-P1-002-03` | Redirect `Hyper-V` default VHDX/VM paths per `ADR-P1-003`, create `Private/Internal Virtual Switches` (zero direct `External Switch` lab VM attachments), and download `Virtual Router VM` image once outside Git | `Mohammed (Owner)` | `TBD (Post-CHG-P1-001 / Wave 2)` | `Not Started (Deferred to Lab Network Setup)` |
| `ACT-P1-002-04` | Deploy `Virtual Router VM` with `Static Memory`, enforce `<= 24 GB` aggregate VM RAM cap (`>= 8 GB` host reserve), and record empirical `RAM/CPU` and checkpoint measurements upon first `P1` VM run | `Mohammed (Owner)` | `TBD (P1 Build Phase)` | `Not Started (Deferred Measurement - RSK-P0-009)` |

---

## 10. Instance Security Check and Sign-Off

* [x] Permanent unique `ADR-P1-002` ID assigned and verified non-conflicting with `00-Governance/Decision-Register.md` and `04-Risk-and-Decision-Management/ADRs/`.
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
| `V1.0` | `2026-12-19` | `CHG-P1-001` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P1-001-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Initial approved detailed ADR `ADR-P1-002` codifying Owner decision `DEC-02` (`OTD-P1-002`): standardizing on `Microsoft Hyper-V` as sole primary Hypervisor with an isolated `Virtual Router VM` on `Private/Internal Virtual Switches`, uninstalling `VirtualBox 7.2.4` and `VMware Workstation 16.2.4` post-approval, preserving `VBSStatus=2`/`Secure Boot`/`TPM 2.0`/`WSL2`, and enforcing `<= 24 GB RAM` VM cap, `>= 8 GB RAM` host reserve, and `Static Memory` for router/SIEM; remediated `OBS-QA-CHG-P1-001-01` and `02` pre-commit and logged `03` as P1 operational sizing guidance (`>= 8 GB` host reserve priority out of `31.77 GB` physical RAM). | Enacts single-hypervisor virtualization and network-isolation architecture prior to manual cleanup and VM creation; zero software uninstalls or VM builds performed under `CHG-P1-001`; runtime `RAM/CPU` and checkpoint metrics truthfully deferred (`RSK-P0-009`). | `Mohammed (Owner)` / `Approved` (`2026-12-19`) |
