# ADR-P0-BACKUP-002 - Permanent Hybrid Backup Strategy (GitHub Private + Offline External USB Git Bundle)

## 3. ADR Control Metadata

| Field | Recorded Value |
|---|---|
| **ADR Document ID** | `ADR-P0-BACKUP-002` |
| **ADR Title** | Adopt Permanent Hybrid Backup Strategy (`GitHub Private` Offsite Remote + Independent Offline External USB `git bundle --all` with `SHA-256` Verification) |
| **Source Template** | `DOC-P0-TPL-003` (`V1.2`) |
| **Version** | `V1.0` |
| **Document Lifecycle Status** | `Approved` |
| **Decision Status** | `Accepted` *(Operational equivalent of `Approved` per `GOV-P0-PRC-001` Sec. `5.6`)* |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. 3.2 - `QA-CHG-P0-008-V1.0`)* |
| **Owner / Approver** | `Mohammed (Owner)` |
| **Submission Date** | `2026-12-16` |
| **Effective Date** | `2026-12-16` |
| **Related Project / WP / Task** | `P0` / Post-`ACT-P0-008` Governance Reconciliation / `CHG-P0-008` |
| **Master Index Reference** | `00-Governance/Decision-Register.md` - Row `ADR-P0-BACKUP-002` *(Index sync status: Synced in `REG-P0-DEC-001 V2.0` under `CHG-P0-008`)* |
| **Supersedes / Superseded By** | `ADR-P0-BACKUP-001` (`Approved - Temporary`, now `Superseded`) / `None` |
| **Repository Path** | `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` |

---

## 4. Context and Problem Statement

* **Background & Trigger:** During Phase 0 governance authoring, `ADR-P0-BACKUP-001` (`Approved - Temporary`, recorded in `00-Governance/Decision-Register.md` `V1.2`) designated the private GitHub repository (`origin/main`) as the sole interim offsite copy while deferring independent offline backup and restore verification until prior to creating the first Phase 1 virtual machine (`P1`) or storing large lab datasets. Under `ACT-P0-008` / `CHG-P0-007` (Commit `7ff3974`, `2026-12-14`), the mandatory backup reassessment and an isolated restore test from an independent removable external USB `git bundle --all` archive were executed and verified (`05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md`, `GOV-P0-EVD-002`, Section `6`). A formal permanent ADR is now enacted to supersede `ADR-P0-BACKUP-001`, ratify recurring backup cadence and retention rules, and record formal closure of `Restore Test: Not Performed`.
* **Constraints & Boundaries:**
  1. Physical workstation constraints (`host Profile C`: `32 GB RAM / 4 GB VRAM`, dual internal NVMe SSDs) paired with an owner-stated **high internet data cost** constraint (`RSK-P0-003`).
  2. Strict separation of Git-tracked text/code/governance artifacts (Class 1) from heavy non-Git lab media such as VM disks, ISOs, packet captures, forensic images, and AI model weights (Class 2), enforced via the hardened `.gitignore` deployed at `7ff3974`.
  3. Default `Private` classification (`P0-T009`), zero secrets or PII in repository or backup bundles (`ADR-P0-SEC-001`), and zero unverified claims (`RSK-P0-009`).
* **Decision Drivers:**
  1. Eliminate single-cloud-provider / account-lockout dependency (`RSK-P0-002`) through a physically independent offline full-history copy.
  2. Maintain zero recurring internet bandwidth overhead for offline backups under high data cost constraints (`RSK-P0-003`).
  3. Guarantee deterministic, cryptographically verifiable (`SHA-256` + `git bundle verify`) and repeatable repository restoration aligned with `ISO/IEC 27001:2022/Amd 1:2024` (A.8.13).

---

## 5. Options Considered

| Option ID | Option Description | Key Advantages | Key Trade-offs / Risks | Verdict (`Selected` / `Rejected` / `Deferred`) |
|---|---|---|---|---|
| `OPT-A` | Retain `GitHub Private` Only (`ADR-P0-BACKUP-001` interim state) | Zero local media handling; already active for every `git push origin main`. | Single cloud account dependency; no physically independent offline copy; fails `P0-T010` exit conditions and leaves `RSK-P0-002` unmitigated prior to Phase 1. | `Rejected` |
| `OPT-B` | Add Paid Cloud Object Storage Mirror (secondary cloud provider sync) | Automated offsite geographic redundancy across two cloud vendors. | Incurs recurring financial and internet upload cost disproportionate to an `~8.4 MB` Git repository; adds cloud credential management overhead and still cannot economically back up multi-gigabyte lab VMs under high data cost constraints. | `Rejected` |
| `OPT-C` | Permanent Hybrid Strategy (`GitHub Private` offsite remote + independent removable external USB `git bundle --all` + `.sha256` sidecar) | Physically independent full-history offline copy at zero internet bandwidth cost; preserves complete Git refs and commit history in a single self-verifying file; already proven via live isolated restore test (`109/109` files, `RTO = 0.355s` in `GOV-P0-EVD-002`). | Requires disciplined manual refresh on the removable USB medium at milestones/weekly reviews; does not protect uncommitted working-tree edits or large non-Git VM disks unless archived separately. | `Selected` |

---

## 6. Decision and Rationale

* **Selected Decision:** Adopt **`OPT-C` (Permanent Hybrid Backup Architecture)** as the authoritative backup strategy for **Master Roadmap V2.0**, formally superseding temporary decision `ADR-P0-BACKUP-001`:
  1. **Class 1 Data (Controlled Git Repository - Governance, Documentation, Code, Scripts, Configs):** Maintained across two physically independent destinations:
     * **Primary Offsite Copy:** Private GitHub remote repository (`origin/main`), synchronized on every verified commit (`git push origin main` only).
     * **Independent Offline Copy:** Dedicated physically independent removable external USB flash drive (`NTFS`, `28.64 GB` capacity, stored outside the repository working tree and separate from internal workstation NVMe drives) storing full-history `git bundle create <bundle-name> --all` archives paired with matching `.sha256` checksum sidecars.
  2. **Class 2 Data (Future Heavy Lab Media - VMs, ISOs, PCAPs, DFIR Images, Ollama Weights):** Strictly excluded from Git via hardened `.gitignore` (`7ff3974`) and excluded from high-cost internet uploads. Reproducible base OS/tool installers are rebuilt from source; non-reproducible lab configurations, detection rules, scripts, and sanitized evidence remain in Class 1, while any future non-reproducible large lab artifact requires dedicated offline media planning before creation.
  3. **Ratified Refresh Cadence and Retention Floor:**
     * **Refresh Cadence:** Generate and verify a fresh `.bundle` + `.sha256` snapshot on the removable USB drive at **every formal milestone / controlled Change Request closure** and on a **weekly cadence aligned with the Weekly Review (`DOC-P0-TPL-002`)** whenever new commits exist.
     * **Retention Policy:** Retain at least the **latest `3` verified `.bundle` + `.sha256` snapshots** on the removable USB drive before pruning older archives.
  4. **Defined `RPO`, `RTO`, and Verified Restore-Test Status:**
     * **Target `RPO`:** `1` committed work session (immediate offsite push per commit; offline USB bundle refresh at milestones and weekly reviews).
     * **Target `RTO`:** `<= 30 minutes` for complete repository restoration, integrity validation, and local security hook reactivation.
     * **Measured `RTO` & Restore-Test Closure:** Live isolated restore test executed on `2026-12-14` (`GOV-P0-EVD-002` Sec. `6.2`) achieved **`RTO = 0.355` seconds** (`git clone` of `8,421,527`-byte bundle `Master_Roadmap_V2_6516ab3_2026-12-14.bundle`), matching `69/69` commits, `109/109` tracked files, `GIT_LS_TREE_MATCH: True`, and `SHA256_NORM_MATCHES: 109/109`. Subsequent live audit on `2026-12-16` confirmed an updated `70`-commit bundle (`Master_Roadmap_V2_7ff3974_2026-12-14.bundle`, `8,437,678` bytes) with sidecar present on the removable USB medium. Status formally closed as **`Restore Test: Performed - Pass (2026-12-14)`**.
  5. **Standardized Restore and Hook-Reactivation Procedure:**
     * Step 1: Verify the target `.bundle` `SHA-256` hash against its `.sha256` sidecar.
     * Step 2: Run `git bundle verify <bundle-file>` and confirm `complete history` and `Exit Code: 0`.
     * Step 3: Clone into a clean target directory via `git clone <bundle-file> <target-dir>`.
     * Step 4: Verify `HEAD`, commit count, tracked file count, and `git ls-tree` integrity.
     * Step 5: Reactivate local secret-scanning protection via `git config --local core.hooksPath .githooks` and verify that `GITLEAKS_BIN` (or `PATH`) resolves to `gitleaks v8.30.1`.
* **Rationale:** `OPT-C` directly resolves `RSK-P0-002` and satisfies all exit conditions of `ADR-P0-BACKUP-001` and `P0-T010` without violating high internet data cost limits (`RSK-P0-003`). Unlike raw file copies, `git bundle --all` preserves the full cryptographic Git object graph and commit history in a single auditable artifact verified natively by Git and `SHA-256`, and its recoverability has been empirically demonstrated rather than assumed.

---

## 7. Expected Outcome and Consequences

* **Positive Outcomes:**
  * Establishes true two-copy geographic/physical independence (`GitHub Private` cloud + offline removable USB) for all controlled project history.
  * Formally closes `Restore Test: Not Performed` -> `Restore Test: Performed - Pass (2026-12-14)` and supports verified reduction of `RSK-P0-002` `Current Residual Risk` from `2 x 4 = 8 (Medium)` to `1 x 3 = 3 (Low)` (`Monitoring`).
  * Zero additional internet upload consumption for offline backups and deterministic sub-minute recovery capability.
* **Negative Consequences / Limitations:**
  * Uncommitted local working-tree modifications remain unprotected until committed and backed up.
  * Offline bundle currency depends on manual Owner execution at milestone closures and weekly reviews, and physical custody of the removable USB drive remains the Owner's responsibility (`Private` classification).
  * Large non-Git VM disk images (`Class 2`) are intentionally outside Git and `git bundle` scope; if non-reproducible VM states are introduced in `P1`-`P5`, separate offline archival procedures will be required.
* **Affected Documents, Projects, and Risks:**
  * Supersedes `ADR-P0-BACKUP-001` in `00-Governance/Decision-Register.md` (`REG-P0-DEC-001` `V2.0`).
  * Directly mitigates `RSK-P0-002` and aligns with `RSK-P0-003` in `04-Risk-and-Decision-Management/Risk-Register.md` (`RSK-REG-P0-001` `V2.0`).
  * Applies to `P0` governance archives and all upcoming `P1`-`P5` / `FLG` controlled repository deliverables; closes the backup-location portion of `OTD-P1-003` (while SSD SMART health and VM-image partition assignment remain resolved in `ADR-P1-003`).

---

## 8. Reassessment Conditions and Sunset Criteria

*(Included proactively as operational continuity triggers for a permanent strategy)*

| Trigger Type | Condition / Threshold | Scheduled Review Milestone / Task | Action Required Upon Trigger |
|---|---|---|---|
| **Periodic Restore Drill Trigger** | Every `6` months or after major repository restructuring / host OS migration (`OTD-P1-001`) | Semi-annual continuity audit / Post-`OTD-P1-001` host readiness | Re-run isolated `git bundle verify` + temporary clone restore test and log evidence. |
| **Media Health / Capacity Trigger** | Removable USB free capacity drops below `20%` (`< 5.7 GB`), I/O error occurs, or physical media is lost/replaced | Event-driven (checked during bundle refresh) | Replace removable USB medium, regenerate fresh verified bundle + `.sha256`, and verify restore. |
| **Scope / Data-Class Trigger** | Creation of non-reproducible large non-Git datasets (e.g., customized forensic evidence archives or lab golden images in `P1`-`P5`) | Prior to storing non-reproducible Class 2 data | Open a separate `CHG-*` / ADR defining offline Class 2 archival storage and retention. |

---

## 9. Implementation Actions and Ownership

| Action ID | Required Action | Owner | Target Date (`YYYY-MM-DD`) | Verification Evidence / Status |
|---|---|---|---|---|
| `ACT-01` | Execute backup reassessment, generate `git bundle --all` + `.sha256` on independent removable USB, and pass isolated restore test | `Mohammed (Owner)` | `2026-12-14` | `Verified` (`GOV-P0-EVD-002` Sec. `6`, Commit `7ff3974`; `109/109`, `RTO = 0.355s`) |
| `ACT-02` | Synchronize summary row `ADR-P0-BACKUP-002` and mark `ADR-P0-BACKUP-001` as `Superseded` in `00-Governance/Decision-Register.md` (`V2.0`) | `Mohammed (Owner)` | `2026-12-16` | `Synced` *(Verified in `00-Governance/Decision-Register.md` `V2.0` under `CHG-P0-008`)* |
| `ACT-03` | Generate updated post-`CHG-P0-008` `.bundle` + `.sha256` on removable USB (achieving `>= 3` retained verified snapshots) and confirm `git bundle verify` (`Exit Code: 0`) | `Mohammed (Owner)` | `2026-12-16` | `Pending Post-Push Execution` *(Recorded externally in `CHG-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)* |

---

## 10. Instance Security Check and Sign-Off

* [x] Permanent unique `ADR-P0-BACKUP-002` ID assigned and verified non-conflicting (`0` hits in `2026-12-16` live audit) with `00-Governance/Decision-Register.md`.
* [x] All `[REQUIRED]` sections (ID, Status, Context, Options, Decision, Outcome, Owner/Actions) completed factually with zero fabricated metrics.
* [x] Zero secrets, credentials, production data, PII, local workstation drive paths, email addresses, or deprecated legacy scope tokens appear in this record (`P0-T009`).
* [ ] Dual-scope `gitleaks v8.30.1` scan (`ADR-P0-SEC-001`, external binary + `.githooks/pre-commit`) executed post-`git add` prior to commit: `Pending` *(Pre-track baseline scan on `7ff3974` passed from `2026-12-16T05:52:47+03:00` to `2026-12-16T05:53:16+03:00` with `Exit Code: 0`; final post-`git add` scan and clean hook pass recorded externally in `CHG-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. `7.4`)*.

| Role | Assigned Party | Decision / Status | Date (`YYYY-MM-DD`) | Commit / Reference |
|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | `Submitted (Verified)` | `2026-12-16` | `Pending Commit` *(Recorded externally per `GOV-P0-PRC-001` Sec. `7.4`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | `Approved with Minor Observations (7/7 Pass)` | `2026-12-16` | `QA-CHG-P0-008-V1.0` |
| **Approver** | `Mohammed (Owner)` | `Approved` | `2026-12-16` | `Recorded externally in CHG-P0-008 Evidence Card per GOV-P0-PRC-001 Sec. 7.4` |

---

## 11. Instance Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-16` | `CHG-P0-008` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P0-008-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Initial approved detailed ADR (`DOC-P0-TPL-003 V1.2`, Sec. `3`-`11`; Change Log schema prospectively aligned with `GOV-P0-PRC-001` Sec. `6.4` per `OBS-QA-CHG-P0-008-06`) superseding temporary decision `ADR-P0-BACKUP-001` with the permanent hybrid backup strategy (`GitHub Private` + removable USB `git bundle --all` + `.sha256`), ratifying milestone + weekly refresh cadence, `>= 3` bundle retention, `RPO`/`RTO`, and closing `Restore Test: Performed - Pass (2026-12-14)` per `GOV-P0-EVD-002`; remediated `OBS-QA-CHG-P0-008-02` and `06` pre-commit. | Establishes permanent offline/offsite backup governance and provisions `04-Risk-and-Decision-Management/ADRs/` without duplicating ADR narrative in `Decision-Register.md`. | `Mohammed (Owner)` / `Approved` (`2026-12-16`) |
