# Master Roadmap V2.0 - Private Engineering Repository

## 1. Purpose and Program Scope

This private repository (`Master_Roadmap_V2` | `origin/main`) is the controlled system of record for **Master Roadmap V2.0 (Roadmap 365 - Cyber Defense + AI Engineering)**.

Authorized program scope is strictly bounded to:
- **Phase 0 (Governance & Planning):** Work Packages `WP-01` through `WP-10`, Deliverables `DEL-P0-001` through `DEL-P0-012`, and Tasks `P0-T001` through `P0-T042`.
- **Official Technical Projects (Post-Gate G0 Only):** `P1` (SOC Lab & SIEM), `P2` (Detection Engineering), `P3` (Incident Response & DFIR), `P4` (Vulnerability Management & Automation), and `P5` (AI + Cybersecurity).
- **Capstone & External Release (Future Phases):** `Flagship` (`FLG` - Phase 9 Integrated AI-Augmented SOC) and a physically separate **Public Sanitized Portfolio** repository (Phase 10, subject to `P0-T009` 10-point release controls).

Deprecated legacy scope identifiers (`DOC-P0-SYS-001` Sec. 2.2) are strictly prohibited across all paths, headers, and records.

## 2. Authoritative Repository Structure (SSOT Map)

Aligned with `03-Documentation-System/Documentation-System-Architecture.md` (`DOC-P0-SYS-001 V1.2`, Section 4.3 and Section 5):

| Directory / File | Authoritative Single Source of Truth (SSOT) Role | Current Operational State (`2026-12-10`) |
|---|---|---|
| `00-Governance/` | Active governance baselines (`WBS_v1.4.md`, `Backlog_v1.7.md`), Master Decision Index (`Decision-Register.md` `V1.2`), `Competency-Matrix.md` (`V1.4`), and read-only `Archive/` | Active - Approved governance baselines maintained |
| `01-Phase-0-Execution/` | Phase 0 execution records, foundational policies (`P0-T003`, `P0-T009`), charter/competency reviews, secret-scanning evidence (`P0-T008 V2.0`), and read-only `Archive/` | Active - `WP-01`-`WP-08` execution records maintained (`CHG-P0-001`/`CHG-P0-002` reconciled) |
| `02-Project-Charters/` | Five approved project charters (`P1 v1.3`, `P2-P4 v1.2`, `P5 v1.1`), `P1/Archive/`, and canonical post-G0 home for `Post-Project-Learning-Review.md` | Active - All 5 charters approved (`DEL-P0-005`); technical builds prohibited before Gate G0 |
| `03-Documentation-System/` | Documentation standard (`DOC-P0-SYS-001 V1.2`), controlled `Templates/` (`DOC-P0-TPL-001`-`007`), synthetic validation `Samples/` (`DOC-P0-SMP-001 V1.1`), and read-only `Archive/` | Active - Approved documentation system remediated under `CHG-P0-003` |
| `04-Risk-and-Decision-Management/` | Active `Risk-Register.md` (`RSK-REG-P0-001 V1.1`), `Decision-and-Change-Management-Process.md` (`GOV-P0-PRC-001 V1.1`), Change Requests (`CHG-P0-001`-`CHG-P0-004`), read-only `Archive/`, and on-demand `ADRs/` | Active - Risk, change process, and formal change records maintained |
| `05-Evidence-and-Quality/` | `WP-08` quality baselines (`GOV-P0-REQ-001 V1.1`, `GOV-P0-RTM-001 V1.0`, `GOV-P0-ACC-001 V1.0`, `GOV-P0-QAC-001 V1.0`) and future `WP-09` Evidence Index & Gate G0 records | Active - `DEL-P0-010` baselines approved; `Run #2`, `ACT-P0-003`, and `WP-09` pending |
| `06-Project-Management/` | Post-G0 execution schedules, milestone tracking, and operational logs (`Daily-Logs/`, `Weekly-Reviews/` provisioned only after Gate G0) | Active Governance Boundary - Operational tracking deferred until post-Gate G0 |
| `07-Reference-and-Standards/` | Read-only master reference baseline (`Master_Roadmap_V2_0_Engineering_Baseline_AR.docx`, `2026-11-12`) | Active - Read-only master baseline preserved |
| `.gitignore` | Local exclusion rules preventing secrets and unwanted local artifacts from entering Git (heavy lab binary hardening gated Pre-`P1` per `ACT-P0-008`) | Active - Phase 0 exclusions active |

## 3. Governance, Security, and Hardware Controls

- **Classification (`P0-T009`):** All files in this repository default to `Private`. No secrets, credentials, PII, or unredacted production data are permitted in Git history or working tree.
- **Secret Scanning (`ADR-P0-SEC-001`):** Dual-scope manual `gitleaks` scanning (`--no-git` and `--log-opts="--no-textconv"`) is mandatory prior to commits; automated pre-commit hooks are deferred to Pre-`P1` (`ACT-P0-008`).
- **Immutability & Encoding (`P0-T003`, `GOV-P0-PRC-001`):** Approved baselines are never silently overwritten; superseded baselines are preserved read-only inside local `Archive/` folders. Active Markdown files enforce `UTF-8` without BOM, zero `U+FFFD`, zero `NUL`, zero trailing whitespace, and `ISO 8601-1:2019` dates/timestamps.
- **Hardware & Backup Disclosures:** Execution architecture is constrained to `Profile C` (`32 GB RAM / 4 GB VRAM`, `600 GB SSD`). `GitHub Private` (`origin/main`) is the interim backup copy only (`ADR-P0-BACKUP-001` - `Approved - Temporary`; restore testing deferred to Pre-`P1` per `ACT-P0-008`).

## 4. Current Phase 0 Status and Gate G0 Boundary

- **Completed Governance Execution:** `WP-01` through `WP-10` (`42/42` Backlog tasks - `100%` per `00-Governance/Backlog_v1.9.md` and `00-Governance/WBS_v1.5.md`), including Phase 2 pre-G0 remediation (`CHG-P0-001`-`CHG-P0-005` and `QA-RUN-P0-002`), `WP-09` (`GOV-P0-EVD-001`, `GOV-P0-G0R-001`, `GOV-P0-G0D-001`), Pre-`WP-10` path unification (`ACT-P0-007` / `CHG-P0-006`, commit `8d0b9a4`), and `WP-10` (`GOV-P0-TRN-001 V1.0`, commit `af88789`).
- **Pending Mandatory Pre-`P1` Gate:** Complete **`ACT-P0-008`** (heavy lab binary `.gitignore` exclusions, automated `gitleaks` pre-commit hook activation and harmless-value block test, and backup architecture reassessment with a documented restore test closing `Restore Test: Not Performed`) prior to creating the first **`P1` VM**, then resolve carried-forward open technical readiness decisions (`OTD-P1-001`-`007`).
- **Gate G0 Status:** **Approved (`2b51fd5`, `2026-12-13`) - Phase 0 & `WP-10` Formally Closed (`42/42` - `100%` per `00-Governance/Backlog_v1.9.md` and `GOV-P0-TRN-001 V1.0`, commit `af88789`).** Entry to **Phase 1** is authorized **strictly conditional** upon completing mandatory Pre-`P1` action **`ACT-P0-008`** (heavy lab binary `.gitignore` exclusions, automated `gitleaks` pre-commit hook activation and harmless-value block test, and backup reassessment with a documented restore test closing `Restore Test: Not Performed`) prior to creating the first **`P1` VM**.
