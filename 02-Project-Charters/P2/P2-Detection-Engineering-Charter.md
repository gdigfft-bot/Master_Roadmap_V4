# Project Charter — P2 Detection Engineering

Document ID: `PC-P2-001`
Project ID: `P2`
Version: `1.2`
Status: `Approved`
Owner: Roadmap 365
Parent Work Package: `WP-04` — Project Charters
Master Baseline: Master Roadmap V2.0 — Engineering Baseline (12 Nov 2026)
Repository Location: `02-Project-Charters/P2/P2-Detection-Engineering-Charter.md`

Document status: This charter is a Phase 0 planning artifact approved by the Project Owner on 2026-11-22 following the Phase 0 independent (`P0-T020`) and integrated (`P0-T021`) charter reviews. It does not authorize technical implementation before the required upstream phases, project review, authorization checks, and execution-plan approval are complete.

---

## 1. Project Summary

| Field | Description |
|---|---|
| Project Name | Detection Engineering |
| Project ID | P2 |
| Primary Track | Cyber Defense / Blue Team / Detection Engineering |
| Planned Execution Phase | Phase 4 — Detection Engineering |
| Technical Prerequisite | Phase 3 — SOC Lab & SIEM (P1) and its approved telemetry/evidence outputs |
| Primary Detection Approach | Sigma-first rules with a Wazuh-compatible execution target for the baseline |
| Input Data | Authorized lab telemetry, selected event schemas, synthetic events, and P1 alert/source context |
| Minimum Rule Baseline | At least 3 bounded, testable detection rules; target 3–5 rules for the initial project set |
| Primary Outputs | Detection-as-Code repository, rule metadata, positive/negative tests, conversion notes, tuning report, demonstration, and post-project learning review |
| Optional Extension | KQL/Sentinel conversion only after separate access, cost, readiness, and scope review; not required for P2 acceptance |

Execution sequencing: P2 depends on P1 telemetry and the approved phase gates. Rule development must use authorized lab or synthetic data and must not be treated as production detection coverage.

## 2. Problem Statement

Security monitoring is incomplete when alerts are created without documented detection logic, known data dependencies, repeatable tests, ATT&CK context, and a method for measuring false positives and false negatives.

P2 addresses this engineering problem by converting bounded threat scenarios into versioned, testable detection rules. Each rule must explain what it detects, which telemetry it requires, how it maps to ATT&CK, how it behaves under positive and negative tests, and what limitations remain.

## 3. Intended User

Primary user: A junior detection analyst or SOC analyst who needs to create, test, explain, and tune a detection rule.

Operational perspective: The user should be able to start from a threat scenario, identify the required data source and fields, inspect the rule logic, validate the rule schema, run positive and negative tests, interpret the result, and document tuning decisions.

This is an authorized training and engineering environment, not a production detection service or a claim of comprehensive enterprise coverage.

## 4. Project Objectives

1. Define a bounded set of threat scenarios that can be generated or replayed safely in the authorized lab.
2. Produce at least 3 testable detection rules, with a target of 3–5 rules for the initial project set.
3. Record each rule's rationale, data source, required fields, ATT&CK mapping, expected behavior, and known limitations.
4. Validate Sigma structure and metadata, then convert or implement the rules for the approved Wazuh baseline where applicable.
5. Execute positive and negative tests and retain reviewable evidence for each rule.
6. Analyze false-positive and false-negative behavior, tune the rules, and document the trade-offs.
7. Maintain the rules and tests as versioned Detection-as-Code with repeatable review and update steps.
8. Demonstrate a traceable path from scenario and telemetry to rule evaluation, alert/search result, and analyst interpretation.

## 5. Scope

### 5.1 In Scope — Mandatory P2 Baseline

- Establish a private Detection-as-Code workspace with versioned rules, metadata, tests, and documentation.
- Select 3–5 bounded scenarios from authorized lab activity and relevant ATT&CK techniques.
- Use Sigma YAML or an equivalent documented rule representation with schema validation.
- Identify the required log source, event fields, collection assumptions, and data-quality dependencies for each rule.
- Convert or implement selected rules for the approved Wazuh target and document conversion limitations.
- Create positive tests that should trigger the intended detection behavior.
- Create negative tests that should not trigger the intended detection behavior, including expected handling of incomplete or ambiguous data where applicable.
- Map each rule to relevant MITRE ATT&CK technique or sub-technique references without claiming complete ATT&CK coverage.
- Review alert output, search results, false positives, false negatives, and tuning decisions.
- Produce a rule catalogue, source/dependency matrix, test results, tuning report, limitations, repeatable demonstration, and post-project learning review.
- Keep all raw lab data and detailed working evidence private; publish only sanitized outputs after review.

### 5.2 Optional Future Extension — Not Required for P2 Acceptance

Microsoft Sentinel/KQL conversion, additional cloud telemetry, broader backend support, and automated CI/pre-commit validation may be considered later. Any such extension requires a separate scope, access, cost, security, and acceptance review. It must not delay or redefine the Wazuh/Sigma baseline.

### 5.3 Engineering Boundaries

- Use only systems, accounts, data, and networks owned by the learner or explicitly authorized for the lab.
- Use synthetic or lab-generated activity. Do not use real customer, employer, or organizational data.
- Do not deploy rules or tests to production environments from this project.
- Do not run destructive, disruptive, or unauthorized attack simulations.
- Do not treat a successful rule conversion as proof of detection quality without positive and negative test evidence.
- Do not claim full threat coverage, production readiness, or a guaranteed absence of false negatives.
- Human review remains required for rule approval, tuning, and release.

## 6. Non-Goals

- Building the P1 SOC/SIEM lab or replacing Wazuh as P1's baseline platform.
- Implementing the full P3 Incident Response and DFIR workflow.
- Implementing a production SOC, enterprise-wide detection programme, or 24/7 monitoring service.
- Deploying Sentinel/KQL as a mandatory platform or creating a parallel cloud implementation.
- Achieving complete MITRE ATT&CK coverage.
- Using real organizational logs, personal data, or live production systems.
- Autonomous response, destructive containment, or automatic remediation.
- Treating AI as the decision-maker for detection approval or analyst disposition.
- Publishing raw rules, data, screenshots, or reports before sanitization and review.

## 7. Architecture Overview

### 7.1 P2 Detection Engineering Baseline

```text
Threat scenario / hypothesis
        |
        v
Required telemetry, event fields, and data dependencies
        |
        v
Sigma rule + metadata + ATT&CK mapping
        |
        v
Schema validation and rule review
        |
        v
Wazuh-compatible conversion or implementation
        |
        v
Positive and negative test harness
        |
        v
Alert/search result and analyst interpretation
        |
        v
False-positive/false-negative analysis and tuning
        |
        v
Versioned Detection-as-Code, evidence, and limitations
```

The architecture separates rule intent, telemetry dependency, backend implementation, test evidence, and analyst interpretation. A converted rule is not accepted until its behavior and limitations are documented.

### 7.2 Optional Future Backend Extension

If a separate extension is approved, selected Sigma rules may be converted to KQL or another supported backend. The extension must retain the same rule metadata, tests, acceptance criteria, and evidence boundary. It is not part of the P2 baseline acceptance path.

## 8. Dependencies and Interfaces

### 8.1 Upstream Dependencies

| Dependency | Why Required | Readiness Condition |
|---|---|---|
| Phase 1 — Technical Foundations | Provides OS, networking, scripting, and log-analysis foundations | Phase 1 exit criteria accepted |
| Phase 2 — Multi-OS & Identity Lab | Provides controlled endpoint activity and lab-generated telemetry | Lab and required event evidence available |
| P1 — SOC Lab & SIEM | Provides event schemas, source map, telemetry, queries, alerts, and triage context | P1 acceptance evidence reviewed and available |
| P2 Project Planning | Establishes approved scenarios, architecture, rules, tests, and risks | This charter and the P2 execution plan reviewed |

### 8.2 Downstream Interfaces

| Consumer | P2 Provides |
|---|---|
| P3 — Incident Response & DFIR | Detection rationale, alert context, tested signals, and rule limitations |
| Phase 7 — Threat Hunting & Cloud Foundations | Hunting hypotheses, data dependencies, and reusable detection logic |
| P5 — AI + Cybersecurity | Sanitized detection logic, alert metadata, and test examples for read-only local RAG and evaluation only |
| Flagship (Phase 9 — Integrated AI-Augmented SOC) | Versioned detections, test evidence, alert contracts, and tuning history |
| Public Sanitized Portfolio | Sanitized rule examples, architecture, test results, and limitations after review |

## 9. Required Knowledge and Competencies

### 9.1 Required Knowledge

- Detection logic and alert lifecycle.
- Sigma schema and rule metadata.
- Windows/Linux event sources and telemetry dependencies.
- MITRE ATT&CK techniques and detection strategies.
- Query logic, parsing, normalization, and field availability.
- Positive/negative testing and false-positive/false-negative analysis.
- Version control, review, and Detection-as-Code practices.
- Lab authorization, data minimization, and evidence sanitization.

### 9.2 Technical Skills

- Write and validate Sigma YAML or an equivalent documented rule format.
- Map rule logic to ATT&CK and required telemetry fields.
- Convert or implement rules for Wazuh and inspect backend limitations.
- Build repeatable positive and negative test cases.
- Analyze alert/search results and tune detection behavior.
- Record rule metadata, test results, limitations, and change history.
- Explain the detection to another analyst without relying on copied configuration.

### 9.3 Competency Evidence

Verified competency requires reviewable rules, tests, explanations, tuning evidence, and a completed `Post-Project-Learning-Review.md`. A self-assessment alone is not proof. `00-Governance/Competency-Matrix.md` should be updated only after the practical evidence and the learner's ability to reproduce and explain the work are reviewed (`ADR-P0-COMP-001`).

## 10. Tools and Technologies

| Tool / Technology | Role in P2 | Status |
|---|---|---|
| SigmaHQ / Sigma schema | Rule representation and metadata | Mandatory baseline |
| sigma-cli or approved converter | Schema validation and backend conversion | Mandatory where conversion is used |
| Wazuh | Primary target backend for the P2 baseline | Mandatory target for selected baseline rules |
| MITRE ATT&CK | Technique mapping and detection context | Mandatory reference |
| Atomic Red Team or equivalent | Optional authorized scenario generation/testing | Conditional; lab authorization required |
| Microsoft Sentinel / KQL | Optional future backend extension | Deferred; not required |
| Git and Markdown | Versioning, review, traceability, and documentation | Mandatory |

Exact versions, backends, deployment details, and test inputs must be validated in the Phase 4 Execution Plan; they are not fixed by this charter.

## 11. Key Deliverables

| Deliverable ID | Deliverable | Minimum Content / Evidence |
|---|---|---|
| `P2-DEL-01` | Detection Engineering Architecture | Rule lifecycle, data flow, trust boundaries, and backend decision |
| `P2-DEL-02` | Detection-as-Code Rule Set | At least 3 bounded rules with versioned source and metadata |
| `P2-DEL-03` | Source and ATT&CK Matrix | Rule, scenario, log source, required fields, technique, and data gaps |
| `P2-DEL-04` | Test Harness and Results | Positive/negative tests, expected behavior, observed results, and rerun instructions |
| `P2-DEL-05` | Conversion and Tuning Report | Backend conversion notes, FP/FN analysis, tuning decisions, and limitations |
| `P2-DEL-06` | Repeatable Demonstration | Scenario-to-rule-to-result walkthrough with sanitized evidence |
| `P2-DEL-07` | Post-Project Learning Review | Completed `02-Project-Charters/P2/Post-Project-Learning-Review.md` with all 10 required sections and linked `Competency Matrix` update |

## 12. Acceptance Criteria

P2 is accepted only when all criteria below have reviewable evidence:

1. At least 3 bounded detection rules are versioned with rationale, data source, required fields, and ATT&CK mapping.
2. Each rule passes the applicable schema or syntax validation.
3. Each rule has a documented positive test and a documented negative test.
4. The selected rules are converted or implemented for the approved Wazuh target, with conversion limitations recorded.
5. The observed alert/search behavior is traceable from scenario and telemetry through rule evaluation to analyst interpretation.
6. False-positive and false-negative observations, tuning actions, and known limitations are documented.
7. Tests are repeatable from documented prerequisites and inputs using authorized lab or synthetic data.
8. The rule set, tests, reports, and screenshots contain no real organizational or personal sensitive data.
9. The final Detection-as-Code output and evidence have been reviewed and are suitable for a sanitized portfolio derivative where approved.
10. The project does not claim complete ATT&CK coverage or production readiness from the bounded test set.
11. `Post-Project-Learning-Review.md` is completed with all 10 required sections, and any resulting competency update is recorded in `00-Governance/Competency-Matrix.md` based on verified evidence.

## 13. Test Strategy

| Test ID | Test Focus | Expected Result | Evidence |
|---|---|---|---|
| `P2-TST-01` | Schema/syntax validation | Each selected rule validates or its limitation is documented | Validation output and rule version |
| `P2-TST-02` | Positive detection behavior | The defined known activity produces the expected detection result | Scenario steps, event data, rule result |
| `P2-TST-03` | Negative behavior | Benign or non-matching activity does not produce the intended alert, or the observed exception is documented | Negative test steps and result |
| `P2-TST-04` | Backend conversion | Wazuh implementation/conversion preserves the intended logic or records the gap | Conversion output and limitation note |
| `P2-TST-05` | FP/FN tuning | Tuning changes are justified and the before/after behavior is recorded | Tuning report and retest evidence |
| `P2-TST-06` | Repeatability | Another run from documented prerequisites reproduces the expected result | Rerun checklist and evidence |

Exact event inputs, test data, and rule identifiers are defined in the Phase 4 Execution Plan; this charter defines the test obligations, not the final event samples.

## 14. Risks and Constraints

| Risk ID | Risk | Potential Effect | Planned Handling |
|---|---|---|---|
| `P2-RSK-01` | P1 telemetry or event fields are unavailable | Rules cannot be tested or produce misleading results | Validate the source matrix and block unsupported rules |
| `P2-RSK-02` | Sigma/backend conversion changes rule meaning | False confidence or missed detections | Validate converted output and document limitations |
| `P2-RSK-03` | False positives or false negatives | Analyst trust and triage quality are reduced | Use positive/negative tests and record tuning decisions |
| `P2-RSK-04` | Test activity is not representative | Results do not generalize beyond the scenario | State assumptions and limits; avoid coverage claims |
| `P2-RSK-05` | Unsafe or unauthorized test generation | Lab exposure or policy violation | Use authorized isolated lab activity only and verify scope |
| `P2-RSK-06` | Tool/schema/version drift | Validation or conversion becomes non-repeatable | Record versions and review changes before updating rules |
| `P2-RSK-07` | Scope expands into production or cloud coverage | Uncontrolled complexity and cost | Keep Sentinel and production deployment outside the baseline |
| `P2-RSK-08` | Host resource limits constrain concurrent Wazuh, endpoint VMs, and scenario generation (32 GB RAM host) | Host instability, dropped events, or unreliable test execution | Run staggered VM profiles, enforce memory/CPU limits, and use bounded synthetic event replay where concurrent live simulation exceeds safe host capacity |

These are initial planning risks. Probability, impact, owner, and residual risk must be assessed in the Risk Register before execution.

## 15. Project Execution and Learning Method

### 15.1 Guided Implementation Workflow

The approved project workflow (`ADR-P0-LEARNING-001`) applies to P2:

1. **Project Planning:** Review this charter, data dependencies, scenarios, deliverables, acceptance criteria, and risks.
2. **Scenario Selection:** Choose bounded authorized scenarios and identify required telemetry fields.
3. **Guided Implementation:** For each rule, explain the threat behavior, write the rule and metadata, validate the schema, implement/convert the backend rule, and record the expected result.
4. **Verification:** Execute positive and negative tests, inspect results, and stop if the result is not understood.
5. **Tuning:** Analyze false positives/negatives, make a justified change, rerun the tests, and record the trade-off.
6. **Project Completion Review:** Inspect every deliverable and acceptance criterion; record open issues rather than claiming completion.
7. **Post-Project Learning & Technical Review:** Complete `Post-Project-Learning-Review.md`, assess detection logic, testing quality, tool limitations, and update `00-Governance/Competency-Matrix.md` strictly based on verified evidence (`ADR-P0-COMP-001`).
8. **Portfolio Preparation:** Produce only sanitized public-facing evidence after review and approval.

**Guided Implementation Gate:** Do not advance from any execution step or rule to the next until the current step's actual output has been verified against its expected result and any validation failure or unexplained test behavior is resolved.

### 15.2 Mandatory Post-Project Learning Review

Upon completion of P2, the file `02-Project-Charters/P2/Post-Project-Learning-Review.md` must be created and completed with all ten mandatory sections required by `ADR-P0-LEARNING-001`:

1. `Project Summary`
2. `What I Learned`
3. `Skills Demonstrated`
4. `Technical Decisions`
5. `Problems & Solutions`
6. `Lessons Learned`
7. `Competency Assessment`
8. `Remaining Knowledge Gaps`
9. `Interview Questions & Answers`
10. `Next Learning Actions`

Evidence-backed outcomes from `Competency Assessment` must be reflected in `00-Governance/Competency-Matrix.md` without counting unverified self-assessment as proof (`ADR-P0-COMP-001`).

## 16. Project Governance

- Charter preparation and review are Phase 0 planning activities; they do not authorize technical implementation.
- Any material change to scope, architecture, tool, rule baseline, test strategy, or acceptance criteria must be recorded through the project change-control process.
- Each change record must include the identifier, description, reason, impact, review outcome, approval status, and updated version.
- Keep project work, raw telemetry, test data, and detailed evidence in the Private Repository.
- Publish only sanitized portfolio material after review.
- Record tool versions, environment details, rule versions, test results, and evidence links during execution.
- Human approval is required before a rule set is treated as accepted or published.

## 17. Open Decisions for Phase 4 Planning

The following implementation details remain open for the Phase 4 Execution Plan:

- Exact rule scenarios and ATT&CK techniques.
- Exact Windows/Linux event sources and required fields.
- Sigma schema/version and converter version.
- Wazuh rule/conversion method and target deployment mode.
- Test harness structure and synthetic event generation method.
- Positive/negative test inputs and expected results.
- Tuning thresholds, alert severity, and false-positive handling.
- Rule repository layout, review workflow, and release/tagging method.
- Whether a separate Sentinel/KQL extension is justified and affordable.

These decisions must be resolved before implementation and must not be invented merely to close the charter.

## 18. Source Alignment and Engineering Notes

### 18.1 Source-derived from Master Roadmap V2.0

- P2 transforms threat scenarios into testable and improvable detection rules.
- Scope includes detection logic, Sigma, platform queries, ATT&CK mapping, data dependencies, positive/negative tests, and FP/FN analysis.
- Tools include SigmaHQ, sigma-cli/backend, Wazuh, ATT&CK, Atomic Red Team, and optional KQL.
- Expected outputs include Detection-as-Code, metadata, tests, conversion notes, and a tuning report.
- Acceptance requires schema validation, positive/negative tests, and documented conversion limitations.
- P2 depends on P1/SOC telemetry and provides repeatable signals to later IR and hunting work.

### 18.2 Engineering decomposition

Project, deliverable, test, and risk IDs; the Sigma-first/Wazuh-baseline execution choice; the detailed release checklist; the test workflow; and the formal `Post-Project-Learning-Review.md` integration (`ADR-P0-LEARNING-001`) are engineering decomposition added to operationalize the Master Roadmap. They are not presented as verbatim source text.

---

## 19. Review & Approval

| Role | Name / Owner | Version | Review Result | Status | Date |
|---|---|---|---|---|---|
| Author / Owner | Roadmap 365 | 1.0 | Initial Phase 0 draft submitted for `P0-T016` | Superseded | 2026-11-18 |
| Independent Audit | Technical Audit Review (`P0-T020`) | 1.1 | Conditional Pass items closed (Downstream IDs `Phase 7`/`Flagship` + `P5` interface, `ADR-P0-LEARNING-001` / `ADR-P0-COMP-001`, `P2-RSK-08`, approval/change log) | Superseded | 2026-11-21 |
| Integrated Review | Cross-Charter Audit (`P0-T021`) | 1.2 | Closed cross-charter findings (`P5` RAG interface symmetry, standardized header `Document status` task references) | Ready for Approval | 2026-11-22 |
| Final Approver | Mohammed (Owner) | 1.2 | Final integrated review completed and charter approved | Approved | 2026-11-22 |

---

## 20. Change Log

| Version | Date | Summary of Changes | Approved By |
|---|---|---|---|
| `1.0` | 2026-11-18 | Initial draft of P2 Detection Engineering Project Charter for `P0-T016`. | — |
| `1.1` | 2026-11-21 | Corrected downstream consumer IDs in Section 8.2 (`P7` → `Phase 7 — Threat Hunting & Cloud Foundations`, `P9` → `Flagship (Phase 9 — Integrated AI-Augmented SOC)`) and added `P5 — AI + Cybersecurity` interface; added mandatory `Post-Project-Learning-Review.md` (`P2-DEL-07`, 10 sections), `Competency Matrix` linkage (`ADR-P0-LEARNING-001` / `ADR-P0-COMP-001`), and Guided Implementation gate in Sections 1, 9.3, 11, 12, and 15; added host resource constraint risk `P2-RSK-08` in Section 14; replaced draft review note with formal Review & Approval and Change Log tables. | Mohammed (Owner) |
| `1.2` | 2026-11-22 | Closed `P0-T021` integrated cross-charter review findings (`XCH-FND-01`, `XCH-FND-05`): aligned Section 8.2 `P5 — AI + Cybersecurity` downstream interface to explicitly specify `read-only local RAG and evaluation only`, matching `P1` and `P5`; standardized header `Document status` to explicitly reference `P0-T020` and `P0-T021` approvals. | Mohammed (Owner) |