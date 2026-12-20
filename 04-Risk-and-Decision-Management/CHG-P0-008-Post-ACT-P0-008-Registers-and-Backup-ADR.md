# Change Request Record - Post-ACT-P0-008 Governance Register Upgrades and Permanent Backup ADR

## 1. Change Control Metadata (`GOV-P0-PRC-001` Sec. 6.3)

| Field | Recorded Value |
|---|---|
| **Change ID** | `CHG-P0-008` |
| **Change Tier** | `Tier 2 (Major)` *(Per `GOV-P0-PRC-001` Sec. 6.1 Auto-Escalation: modifies approved decision status, risk register residual scores/statuses, and provisions `ADRs/` directory)* |
| **Change Date** | `2026-12-16` |
| **Prior Related / Rejected CHG ID** | `None` *(Follow-up governance reconciliation explicitly deferred from `CHG-P0-007` / `GOV-P0-EVD-002` Sec. 8)* |
| **Requester & Responsible Owner** | `Mohammed (Owner)` |
| **Affected Artifacts & IDs** | 1. **New Detailed ADR:** `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` (`ADR-P0-BACKUP-002`, `V1.0` - instantiates `DOC-P0-TPL-003 V1.2`, provisions `04-Risk-and-Decision-Management/ADRs/` for the first time); 2. **Upgraded Register:** `00-Governance/Decision-Register.md` (`REG-P0-DEC-001`, `V1.2` -> `V2.0`, superseding `ADR-P0-BACKUP-001`, indexing `ADR-P0-BACKUP-002`, and updating Phase 2 activation status of `ADR-P0-SEC-001`); 3. **Upgraded Register:** `04-Risk-and-Decision-Management/Risk-Register.md` (`RSK-REG-P0-001`, `V1.1` -> `V2.0`, updating `RSK-P0-001`, `RSK-P0-002`, and `RSK-P0-003` strictly from `7ff3974` published evidence while preserving `RSK-P0-004` through `RSK-P0-010` with unchanged scores and `Open` status); 4. **New Archives (Read-Only):** `00-Governance/Archive/Decision-Register-v1.2.md` & `04-Risk-and-Decision-Management/Archive/Risk-Register-v1.1.md`; 5. **This Change Record:** `04-Risk-and-Decision-Management/CHG-P0-008-Post-ACT-P0-008-Registers-and-Backup-ADR.md` (`CHG-P0-008`, `V1.0`) |
| **Classification** | `Private` *(Default per `P0-T009`)* |
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context per `GOV-P0-PRC-001` Sec. 3.2 - `QA-CHG-P0-008-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* |
| **Approver** | `Mohammed (Owner)` |
| **Approval Decision** | `Approved` |
| **Updated Version(s)** | `CHG-P0-008` (`V1.0`), `ADR-P0-BACKUP-002` (`V1.0`), `REG-P0-DEC-001` (`V1.2` -> `V2.0`), `RSK-REG-P0-001` (`V1.1` -> `V2.0`) |
| **Archive References** | `00-Governance/Archive/Decision-Register-v1.2.md` (`11,645` bytes, `SHA256: 2840C5292DC35C2E48DFB04162B8CDA81B5327575B66F399692768DDE9ED9D05`); `04-Risk-and-Decision-Management/Archive/Risk-Register-v1.1.md` (`39,317` bytes, `SHA256: 7F1735BCE0722CD151F411552ED6671ACF63EF7C1B24E05ED9AB136CED4BC811`) |
| **Implementation Evidence & Commit Reference** | Pre-Track Read-Only Audit on `7ff3974` (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`); `GOV-P0-EVD-002` (`7ff3974`); `QA-CHG-P0-008-V1.0`; final post-`git add` dual-scope `gitleaks v8.30.1` logs, clean hook pass, `ACT-03` USB bundle verification, and commit SHA recorded externally in `CHG-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. 7.4 |
| **Change Record Status** | `Approved (Pending Implementation)` *(Internally per `GOV-P0-PRC-001` Sec. 7.4; formally marked `Closed` externally in `CHG-P0-008` Evidence Card upon verified commit, push, and `ACT-03` USB bundle update)* |
| **Baseline Cut-Off Evaluated** | `main...origin/main` at Commit `7ff3974` (`7ff397494b4fee1c07f9ff3d7afb425c7355cb39`, `70` commits, `2026-12-14T22:16:52+03:00`) |

---

## 2. Reason and Change Description

### 2.1 Root Driver
Following formal closure of Phase 0 (`6516ab3`, `42/42` - `100%`) and verified completion of all three mandatory Pre-`P1` hardening controls under `ACT-P0-008` / `CHG-P0-007` (`GOV-P0-EVD-002`, Commit `7ff3974`, `2026-12-14`), the authoritative governance registers (`00-Governance/Decision-Register.md` `V1.2` and `04-Risk-and-Decision-Management/Risk-Register.md` `V1.1`) were intentionally held unchanged during `CHG-P0-007` so that register upgrades would rely solely on committed, pushed, and QA-verified evidence (`GOV-P0-EVD-002` Sec. 2.2 & Sec. 8).

### 2.2 Controlled Modifications Included in `CHG-P0-008`
1. **Provision `04-Risk-and-Decision-Management/ADRs/` and Publish `ADR-P0-BACKUP-002` (`V1.0`):** Instantiate `DOC-P0-TPL-003` (`V1.2`, Sections `3`-`11`, without editing the master template) to supersede interim decision `ADR-P0-BACKUP-001` (`Approved - Temporary`) with the permanent hybrid backup strategy (`GitHub Private` offsite remote + independent offline removable USB `git bundle --all` + `.sha256` sidecar), ratifying formal refresh cadence (every milestone closure + weekly aligned with `DOC-P0-TPL-002`), retention floor (at least latest `3` verified bundles), `RPO`/`RTO` targets (`RTO <= 30 minutes`, measured `0.355s`), and recording closure of **`Restore Test: Performed - Pass (2026-12-14)`**.
2. **Archive `Decision-Register.md V1.2` Byte-for-Byte and Promote `V2.0`:** Preserve `00-Governance/Archive/Decision-Register-v1.2.md` byte-identical to `7ff3974`; add a single SSOT index row for `ADR-P0-BACKUP-002` without duplicating its full ADR narrative (`GOV-P0-PRC-001` Sec. 4); mark `ADR-P0-BACKUP-001` as `Superseded (by ADR-P0-BACKUP-002)`; and update `ADR-P0-SEC-001` to reflect verified Phase 2 activation (`.githooks/pre-commit` Fail-Closed mode `100755`, live synthetic block test in `GOV-P0-EVD-002` Sec. `5`, and clean commit pass at `7ff3974` recorded externally in the `ACT-P0-008` Evidence Card) while keeping GitHub Secret Scanning non-reliance intact.
3. **Archive `Risk-Register.md V1.1` Byte-for-Byte and Promote `V2.0`:** Preserve `04-Risk-and-Decision-Management/Archive/Risk-Register-v1.1.md` byte-identical to `7ff3974`; evaluate and update Status and `Current Residual Risk` **exclusively** for the three risks backed by published `7ff3974` evidence:
   * `RSK-P0-001`: `Open` (`3 x 5 = 15 High`) -> `Monitoring` (`1 x 5 = 5 Medium`)
   * `RSK-P0-002`: `Open` (`2 x 4 = 8 Medium`) -> `Monitoring` (`1 x 3 = 3 Low`)
   * `RSK-P0-003`: `Open` (`3 x 4 = 12 High`) -> `Monitoring` (`2 x 3 = 6 Medium`, conservative reduction preserving `Target Residual: 1 x 3 = 3 Low` until a formal push-size threshold/check is established)
   * `RSK-P0-004` through `RSK-P0-010`: **Zero score reduction and zero status change** (all `7` remain `Open`, including `RSK-P0-004` awaiting Phase 1+ empirical runtime telemetry and `RSK-P0-010` remaining `Unverified (TBD)`).

---

## 3. Six-Dimension Impact Assessment (`GOV-P0-PRC-001` Sec. 6.2.A)

| Impact Dimension | Concrete Evaluation |
|---|---|
| **1. Scope & Governance** | Strictly confined to Track A post-`7ff3974` governance reconciliation. Zero edits to closed Phase 0 baselines (`Backlog_v1.9.md`, `WBS_v1.5.md`, `Phase-0-Closure-Handoff.md`, `Phase-0-Gate-G0-Decision.md`, `CHG-P0-007`, `GOV-P0-EVD-002`), zero edits to master templates (`DOC-P0-TPL-*`), zero edits to any of the `40` existing `Archive/` files, and zero Phase 1 technical builds (`VM`, `Hypervisor`, `ISO`, `Ollama`, or `Wazuh`). |
| **2. Dependencies & Sequencing** | Prerequisite `ACT-P0-008` / `CHG-P0-007` is formally closed on `origin/main` at `7ff3974` (`2026-12-14`). Completing `CHG-P0-008` establishes `04-Risk-and-Decision-Management/ADRs/` and `REG-P0-DEC-001 V2.0` cleanly ahead of Track B Wave 1 (`CHG-P1-001`: `OTD-P1-001` to `OTD-P1-003`) and Wave 2 (`CHG-P1-002`: `OTD-P1-004` to `OTD-P1-007`). |
| **3. Acceptance Criteria & `RTM`** | Preserves 100% of closed Phase 0 `RTM`, `Acceptance Register`, and `Gate G0` (`13/13 Pass`) baselines untouched. Fulfills `ADR-P0-BACKUP-001` reassessment exit conditions, `GOV-P0-PRC-001` Sec. 4 SSOT indexing, and `ISO 31000:2018` evidence-only residual risk discipline. |
| **4. Verification Evidence** | Grounded directly in live deterministic evidence: `GOV-P0-EVD-002` (`7ff3974`, `SHA256: 4CB58FDD3ECA1AF0C45F93E78188145FE2F28A2ED2234E9B4B2F5F9C6F9F6216`), `GOV-P0-SEC-001 V2.0` (`d779bbf`), and Pre-Track Read-Only Audit on `7ff3974` (`2026-12-16T05:52:44+03:00` to `2026-12-16T05:53:25+03:00`: `6/6 PASS` pinned hashes, `64/64` clean active `.md`, live dual-scope `gitleaks v8.30.1` `Exit Code: 0` across `70` commits, and verified `7ff3974` bundle on removable USB). **Transparent Audit Disclosure (`OBS-QA-CHG-P0-008-04`):** The combined Pre-Track audit report printed `TOTAL_BLOCKING_ISSUES: 1` solely due to out-of-scope Track B check `ID_CHECK | ADR-P1-001 | Hits=4` (verified verbatim as illustrative examples inside `ADR-Template.md` and `Documentation-System-Architecture.md` plus their archives); within Track A (`CHG-P0-008`), **blocking issues = `0`** (`CHG-P0-008: 0 hits`, `ADR-P0-BACKUP-002: 0 hits`, all `3` target paths absent). |
| **5. Security & Classification** | Classification remains `Private` (`P0-T009`). Zero secrets, credentials, PII, local workstation drive paths, email addresses, or deprecated legacy scope identifiers appear in any new or upgraded artifact. Enforces `UTF-8` without BOM (pure 7-bit ASCII), `git diff --cached --check = 0`, dual-scope `gitleaks v8.30.1` (`Exit Code: 0`), and `.githooks/pre-commit` Fail-Closed execution. |
| **6. Downstream Docs, Risks & `Profile C`** | Reduces verified `Current Residual Risk` strictly on `RSK-P0-001` (`15 -> 5`), `RSK-P0-002` (`8 -> 3`), and `RSK-P0-003` (`12 -> 6`) without touching `RSK-P0-004` (`host Profile C` runtime risk remains `12 High` pending Phase 1+ benchmarks). Closes `DOC-P0-TPL-004` template conformance note in `Risk-Register.md` (`V1.2` verified live). |

---

## 4. Strict Scope Isolation and Pre-Commit Verification Gates

* **Exact File Set (`6` changed/added paths total):**
  1. `04-Risk-and-Decision-Management/CHG-P0-008-Post-ACT-P0-008-Registers-and-Backup-ADR.md` (New)
  2. `04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md` (New)
  3. `00-Governance/Archive/Decision-Register-v1.2.md` (New read-only archive - exact byte match to `7ff3974`)
  4. `00-Governance/Decision-Register.md` (Modified: `V1.2` -> `V2.0`)
  5. `04-Risk-and-Decision-Management/Archive/Risk-Register-v1.1.md` (New read-only archive - exact byte match to `7ff3974`)
  6. `04-Risk-and-Decision-Management/Risk-Register.md` (Modified: `V1.1` -> `V2.0`)
* **Mandatory Pre-Commit Gates (Executed After Isolated QA & Owner Sign-Off):**
  1. Byte-for-byte `SHA-256` match verified for both new archive snapshots against `7ff3974`.
  2. `100%` `SHA-256` immutability verified for all closed Phase 0 baselines, master templates (`DOC-P0-TPL-*`), `.gitignore`, `.githooks/pre-commit`, and all `40` prior `Archive/` files.
  3. Active Markdown hygiene verified across all `66/66` active `.md` files (`UTF-8` no BOM, zero `U+FFFD`, zero `NUL`, zero mojibake, zero trailing whitespace) and `git diff --cached --check = 0`.
  4. Post-`git add` dual-scope `gitleaks v8.30.1` (`--no-git` and `--log-opts=--no-textconv`) returns `no leaks found` (`Exit Code: 0`).
  5. Clean commit passes through `.githooks/pre-commit` (`Exit Code: 0`), pushes solely via `git push origin main`, and is followed by a verified offline USB `git bundle --all` + `.sha256` refresh (`ACT-03`).

---

## 5. Review, Approval, and Change Log

### 5.1 Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `CHG-P0-008` (`V1.0`), `ADR-P0-BACKUP-002` (`V1.0`), `Decision-Register.md` (`V2.0`), and `Risk-Register.md` (`V2.0`) grounded strictly in `7ff3974` and `2026-12-16` live read-only audit outputs, and remediated all `QA-CHG-P0-008-V1.0` observations (`OBS-QA-CHG-P0-008-01` through `06`) pre-commit | `Submitted (Verified)` | `2026-12-16` | `Pending Commit` *(Recorded externally in `CHG-P0-008` Evidence Card per `GOV-P0-PRC-001` Sec. 7.4)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Independent isolated QA audit of `CHG-P0-008` package against `GOV-P0-PRC-001`, `DOC-P0-TPL-003 V1.2`, `DOC-P0-TPL-004 V1.2`, `GOV-P0-EVD-002`, `ISO 31000:2018`, SSOT rules, and non-fabrication boundaries | `Approved with Minor Observations (7/7 Pass - 0 Critical/High)` | `2026-12-16` | `QA-CHG-P0-008-V1.0` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2 - Major` Change Approval and baseline promotion authorization after Isolated QA verification and pre-commit remediation of `OBS-QA-CHG-P0-008-01` through `06` | `Approved` | `2026-12-16` | `Recorded externally in CHG-P0-008 Evidence Card per GOV-P0-PRC-001 Sec. 7.4` |

### 5.2 Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-12-16` | `CHG-P0-008` (`Tier 2 - Major`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(`QA-CHG-P0-008-V1.0`: `Approved with Minor Observations`, `7/7 Pass`)* | Approved Change Request authorizing provisioning of `04-Risk-and-Decision-Management/ADRs/`, publication of `ADR-P0-BACKUP-002` (`V1.0`) superseding `ADR-P0-BACKUP-001`, and controlled `V2.0` upgrades of `Decision-Register.md` and `Risk-Register.md` backed strictly by `7ff3974` (`GOV-P0-EVD-002`) evidence; remediated all `6` QA observations (`OBS-QA-CHG-P0-008-01` full ISO timestamps, `02` synchronized approval/superseding states, `03` split attribution of clean-commit pass, `04` transparent `TOTAL_BLOCKING_ISSUES: 1` out-of-scope disclosure, `05` `RSK-P0-004`-`009` reference/wording alignment and live historical checks, and `06` Change Log schema alignment and deterministic pre/post-commit gates). | Reconciles governance registers and permanent backup policy post-`ACT-P0-008` with zero modification to closed Phase 0 baselines, templates, existing `40` archives, or unverified risks `RSK-P0-004` through `RSK-P0-010`. | `Mohammed (Owner)` / `Approved` (`2026-12-16`) |
