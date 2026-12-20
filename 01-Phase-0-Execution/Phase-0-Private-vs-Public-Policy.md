# Phase 0 Private Repository vs Public Sanitized Portfolio Policy

## Control information

| Field | Recorded value |
|---|---|
| Backlog task | `P0-T009` |
| Work package | `WP-02` |
| Deliverable | `DEL-P0-002` — Repository structure and policy |
| Dependency | `P0-T005` — Done |
| Version | `V1.1` |
| Status | `Approved` |
| Classification | `Private` *(Default per `P0-T009`)* |
| Owner / Approver | `Mohammed (Owner)` |
| Effective Date | `2026-12-10` |
| Evidence path | `01-Phase-0-Execution/Phase-0-Private-vs-Public-Policy.md` |
| Archive path | `01-Phase-0-Execution/Archive/Phase-0-Private-vs-Public-Policy-v1.0.md` |
| Supersedes | `Phase-0-Private-vs-Public-Policy.md` (`V1.0` — archived read-only in `01-Phase-0-Execution/Archive/Phase-0-Private-vs-Public-Policy-v1.0.md`) |

## Policy objective

Keep detailed working material in the Private Repository and publish only reviewed, sanitized, reproducible outputs in the Public Sanitized Portfolio. The private/public split is a release-control boundary, not a promise that a file is safe merely because it has been moved or renamed.

The default classification is **Private**. A public release requires deliberate sanitization, secret scanning, review, and approval.

## Repository roles

| Repository | Primary role | Default access/content |
|---|---|---|
| Private Repository | System of record for planning, execution, evidence, decisions, and working material | Private by default; may contain detailed internal context but must not contain usable secrets. |
| Public Sanitized Portfolio | External presentation of selected projects and verified work products | Public only after sanitization and review; contains synthetic or approved non-sensitive material. |

The two repositories must remain separate. Do not mirror the complete private repository into a public repository, and do not use a public repository as the working system of record.

## Content classification

### Private Repository only

Keep the following private unless a separate approved release decision explicitly allows a sanitized derivative:

- Full Master Roadmap, Phase Execution Plans, daily/weekly logs, ADRs, troubleshooting notes, commands, and internal working notes.
- Risk, decision, competency, acceptance, and review records containing internal context or personal information.
- Lab inventories, raw telemetry, raw logs, PCAPs, screenshots, case files, and incident or vulnerability data.
- Real hostnames, internal IP addresses, account names, organization identifiers, customer or employer information, and unpublished research.
- Local configuration, `.env` files, credentials, tokens, cookies, API keys, private keys, certificates with private material, and authentication artifacts.
- Drafts or evidence that has not completed sanitization and review.

### Public eligible after sanitization and approval

The following may be published only after the release checklist passes:

- Project overview, objective, architecture diagram, key features, prerequisites, and reproducible run instructions.
- Sanitized source code, configuration templates with placeholders, synthetic examples, and non-sensitive test data.
- Test results, sanitized reports, demos, screenshots, limitations, references, and licenses.
- Public-facing README, documentation, and changelog that do not reveal private context or sensitive infrastructure details.

### Never publish

Never publish a secret or sensitive artifact, including passwords, API keys, tokens, private keys, `.env` files, raw credentials, real customer/organization data, unredacted incident evidence, or private infrastructure details. If a secret is exposed, revoke or rotate it immediately and record the incident and corrective action.

## Sanitization and release workflow

1. **Draft privately.** Create and maintain the original work only in the Private Repository.
2. **Classify.** Mark the proposed output as Private, Public Eligible, or Never Publish. When uncertain, keep it Private.
3. **Create a derivative.** Copy only the intended output into a release staging area; do not export the whole private folder or its Git history.
4. **Sanitize.** Remove secrets, personal data, organization identifiers, internal paths, hostnames, IPs, raw logs, metadata, and other non-public context. Replace real data with synthetic values and credentials with placeholders.
5. **Scan.** Run secret scanning, including Gitleaks, on the staged public derivative and review the Git diff and history that will be published.
6. **Review.** Check README, code, configuration, examples, reports, screenshots, links, and metadata for completeness and unintended disclosure.
7. **Approve.** The project owner or designated reviewer records the release decision, scope, evidence, and commit/reference. No public push occurs before approval.
8. **Publish separately.** Push only the approved sanitized derivative to the Public Sanitized Portfolio repository using its own remote and history.
9. **Monitor and correct.** If a disclosure is found after publication, remove the exposure, revoke/rotate affected secrets, preserve evidence, and record corrective action. Removing a file alone does not invalidate exposure in Git history.

## Public-release checklist

- [ ] The output has an identified owner and release scope.
- [ ] The public derivative contains no secrets, credentials, private keys, `.env` files, or authentication artifacts.
- [ ] Real personal, customer, employer, or organization data has been removed or replaced with synthetic data.
- [ ] Internal paths, hostnames, IP addresses, topology details, and private links have been removed or generalized.
- [ ] The README and run instructions work without private files or undisclosed infrastructure.
- [ ] Configuration values are placeholders or safe public defaults.
- [ ] Reports, screenshots, logs, and metadata have been reviewed and sanitized.
- [ ] Gitleaks and any required file/history checks completed with retained evidence.
- [ ] The reviewer recorded the decision, scope, evidence, and commit/reference.
- [ ] The public repository is separate from the Private Repository and uses only the approved derivative.

## Roles and decisions

| Role | Responsibility |
|---|---|
| Project owner | Owns classification, release scope, and final approval. |
| Implementer | Creates the private source and sanitized derivative, runs checks, and records evidence. |
| Reviewer | Performs an independent disclosure and completeness review before publication. |

If ownership or classification is unclear, publication is not approved until the ambiguity is resolved and recorded.

## Acceptance mapping

| Backlog field | Recorded result |
|---|---|
| Task description | Document the policy for the Private Repository versus the Public Sanitized Portfolio. |
| Acceptance criterion | The policy defines what remains private and what may be published after sanitization and review. |
| Evidence | This file: `01-Phase-0-Execution/Phase-0-Private-vs-Public-Policy.md` |
| Review state | Task `Done` in `Backlog_v1.7.md`; `V1.1` metadata reconciliation `Approved` under `CHG-P0-002` |

## Review note

Task `P0-T009` is recorded as `Done` in `00-Governance/Backlog_v1.7.md`. This policy defines the private/public boundary and release controls; it does not authorize publication of any specific artifact. This `V1.1` controlled revision under `CHG-P0-002` (`ACT-P0-002`) reconciles internal governance metadata (`QA-CHK-003` and `P0-T009` portion of `QA-CHK-014`) and removes stale pending-approval footer wording without altering any classification, sanitization, or public-release control. This record does not constitute Gate `G0` approval or authorize Phase 1 / `P1`–`P5` execution.

## Review and Approval

| Role | Assigned Party | Review / Approval Scope | Status / Decision | Date (`ISO 8601-1:2019`) | Commit / Reference |
|---|---|---|---|---|---|
| **Author** | `Mohammed (Owner)` *(AI-Assisted Drafting)* | Authored `V1.1` metadata and review-state reconciliation for `P0-T009` under `CHG-P0-002` (`ACT-P0-002`) without altering substantive approved content | `Submitted (Verified)` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |
| **Reviewer** | Independent QA Audit Function *(Isolated Audit Context)* | Audited `V1.1` reconciliation against `ACT-P0-002`, `CHG-P0-002` (`V1.1`), `GOV-P0-PRC-001`, `P0-T003`, `P0-T009`, and Gate `G0` safeguards | `Approved Ready (Verified — 7/7 Pass)` | `2026-12-10` | `QA-P0-WAVE2-ACT-P0-002` |
| **Approver** | `Mohammed (Owner)` | Formal `Tier 2` baseline approval under `CHG-P0-002` (`Effective Date` activation) | `Approved` | `2026-12-10` | `Pending Commit` *(Recorded in `Wave-2-ACT-P0-002-Evidence-Draft.md` / `P0-T038`)* |

## Change Log

| Updated Version | Date (`YYYY-MM-DD`) | Change ID / Ref | Author / Reviewer | Reason & Summary of Changes | Impact Summary | Approval (`Approver / Decision / Date`) |
|---|---|---|---|---|---|---|
| `V1.0` | `2026-11-18` | `P0-T009` *(Initial Baseline)* | `Mohammed (Owner)` | Initial Phase 0 execution record committed at `033657c` and closed as `Done` in `00-Governance/Backlog_v1.7.md`; preserved read-only in `01-Phase-0-Execution/Archive/`. | Establishes initial `P0-T009` evidence record. | `Mohammed (Owner)` / `Approved (Historical — Done in Backlog_v1.7.md)` (`2026-11-18`) |
| `V1.1` | `2026-12-10` | `CHG-P0-002` (`ACT-P0-002` — `Tier 2 Precautionary Escalation`) | `Mohammed (Owner)` *(AI-Assisted Drafting)* / Independent QA Audit Function *(Verified — `QA-P0-WAVE2-ACT-P0-002`)* | Reconciled `In Review` header and `L97`/`L101` footers to match `Done` status in `Backlog_v1.7.md` (`QA-CHK-003` & `P0-T009` portion of `QA-CHK-014`), added explicit `Private` classification and control metadata, preserved all policy controls verbatim, archived `V1.0` byte-for-byte, and added `Review and Approval` and `Change Log` tables. | Aligns internal governance metadata with closed `Done` status in `Backlog_v1.7.md`; zero changes to approved substantive content, scope, or acceptance criteria; does not promote deliverables to `Pass` prior to `Run #2` or authorize Gate `G0` / Phase 1. | `Mohammed (Owner)` / `Approved` (`2026-12-10`) |
