# Phase 0 Gitignore Evidence

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T007` |
| Work package | `WP-02` |
| Deliverable | `DEL-P0-002` — Repository structure and policy |
| Dependency | `P0-T004` — Done |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Gitignore-Evidence.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Gitignore-Evidence-v1.0.md` |
| Supersedes | `Phase-0-Gitignore-Evidence.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Gitignore-Evidence-v1.0.md`) |
| Rules file | `.gitignore` at the project root |

## Purpose

The root `.gitignore` prevents common local-only files, secrets, private configuration, generated outputs, caches, and operating-system artifacts from being added to the repository accidentally.

The rules do not replace secret scanning, review of staged files, or removal of a secret that has already been committed. A `.gitignore` rule also does not affect a file that is already tracked.

## Rule groups

| Group | Rules | Intended protection |
|---|---|---|
| Operating-system files | `.DS_Store`, `Thumbs.db`, `Desktop.ini` | Prevent machine-specific shell metadata. |
| Editor/workspace files | `.idea/`, `.vscode/`, swap files, backup files | Prevent local editor state and temporary recovery files. |
| Environment and local configuration | `.env`, `.env.*`, `*.local`, `secrets/`, `private/`, `credentials/`, `.aws/` | Prevent local configuration and credential-bearing paths. `.env.example` and `.env.template` remain allowed. |
| Private keys | `*.pem`, `*.key`, `*.p12`, `*.pfx` | Prevent common private-key and certificate-bundle formats. |
| Python artifacts | `__pycache__/`, `*.py[cod]`, virtual environments, test caches, coverage output | Prevent local runtimes and generated caches. |
| Node/package artifacts | `node_modules/`, package-manager debug logs | Prevent downloaded dependencies and local logs. |
| Generated output | `dist/`, `build/`, `out/`, `coverage/`, `artifacts/` | Prevent generated build and report output unless explicitly needed as reviewed evidence. |
| Temporary/log files | `tmp/`, `temp/`, `*.tmp`, `*.temp`, `*.log` | Prevent transient files and local logs. |

## Test cases

The following representative path checks were evaluated against the root `.gitignore` patterns using Git's `check-ignore --no-index` in a temporary isolated test harness:

| Path | Expected result | Result |
|---|---|---|
| `.env` | Ignored | Pass |
| `.env.local` | Ignored | Pass |
| `.env.example` | Not ignored | Pass |
| `secrets/api-token.txt` | Ignored | Pass |
| `.aws/credentials` | Ignored | Pass |
| `private/notes.txt` | Ignored | Pass |
| `server.pem` | Ignored | Pass |
| `node_modules/package.json` | Ignored | Pass |
| `.venv/Scripts/python.exe` | Ignored | Pass |
| `build/output.bin` | Ignored | Pass |
| `logs/application.log` | Ignored | Pass |
| `README.md` | Not ignored | Pass |
| `sources/Backlog_v1.2.docx` | Not ignored | Pass |
| `01-Phase-0-Execution/Phase-0-Gitignore-Evidence.md` | Not ignored | Pass |

The test harness was created only for this pattern check and removed after the test. Result: **PASS** — all listed ignored paths were ignored and all listed allowed paths were not ignored. The project mirror itself remains without `.git` metadata; no repository state was created or changed.

## Review and limitations

- The `.gitignore` file is present at the project root.
- The rules cover local files, common secrets, environments, generated outputs, and temporary files.
- Project reference documents under `sources/` are not ignored so they remain visible as controlled reference material in the local mirror.
- The rules should be reviewed if the repository adds new languages, tools, generated-output locations, or approved evidence formats.

## Acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Create and test `.gitignore` rules for local files, secrets, and unsuitable outputs. |
| Acceptance criterion | The `.gitignore` file exists at the correct path and the rules are reviewed with evidence. |
| Evidence | `.gitignore` and this file: `01-Phase-0-Execution/Phase-0-Gitignore-Evidence.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T007` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata and removes stale pending-approval footer wording while preserving all historical `.gitignore` rule groups and isolated test-harness inputs/results verbatim. Scheduled pre-`P1` `.gitignore` hardening for heavy lab binaries remains tracked separately under `ACT-P0-008` / `RSK-P0-003`. This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T007` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T007` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `4feafd4` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T007` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header and `L71`/`L75` footers to match `Done` status in `Backlog_v1.7.md`, added `Private` classification and control metadata, preserved `.gitignore` rules and historical test cases verbatim, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
