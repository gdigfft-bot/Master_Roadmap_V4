# Project Charter — P5 AI + Cybersecurity

Document ID: `PC-P5-001`
Project ID: `P5`
Version: `1.1`
Status: `Approved`
Owner: Roadmap 365
Parent Work Package: `WP-04` — Project Charters
Master Baseline: Master Roadmap V2.0 — Engineering Baseline (12 Nov 2026)
Repository Location: `02-Project-Charters/P5/P5-AI-Cybersecurity-Charter.md`

Document status: This charter is a Phase 0 planning artifact approved by the Project Owner on 2026-11-22 following the Phase 0 independent (`P0-T020`) and integrated (`P0-T021`) charter reviews. It does not authorize technical implementation before the required upstream phases, project review, authorization checks, and execution-plan approval are complete.

---

## 1. Project Summary

| Field | Description |
|---|---|
| Project Name | AI + Cybersecurity |
| Project ID | P5 |
| Primary Track | AI-Augmented Cybersecurity / Local LLM Engineering / AI Security & Evaluation |
| Planned Execution Phase | Phase 8 — AI + Cybersecurity |
| Technical Prerequisite | Technical scripting/API foundations, sanitized upstream artifacts from P1–P4, and verified local hardware profile (Profile C) |
| Primary Workflow Approach | Sanitized case & playbook ingestion → local RAG retrieval → structured grounded advisory response with citations → human analyst review → multi-metric & adversarial evaluation |
| Input Data | Sanitized or synthetic alerts, detection notes, incident timelines, vulnerability summaries (from P1–P4), and curated local security playbooks; strictly zero secrets, zero PII, and zero production logs |
| Minimum Project Baseline | One local read-only advisory AI assistant powered by Ollama (small quantized 3B–4B model), a lightweight local vector store for playbook/case RAG, citation-backed structured outputs with explicit abstention on missing context, a fixed 5-category evaluation dataset, a multi-metric scorecard, and prompt-injection red-team testing |
| Primary Outputs | AI system architecture, AI threat model (`OWASP LLM Top 10` & `NIST AI RMF`), local RAG assistant, fixed evaluation dataset, multi-metric scorecard, prompt-injection security report, model card, and post-project learning review |
| Optional Extension | Larger local models, cloud LLM APIs, fine-tuning, or broader agentic workflows only after separate privacy, safety, cost, hardware, and scope review; not required for P5 acceptance |

Execution sequencing: P5 operates strictly as a local, read-only advisory assistant over sanitized or synthetic data. The assistant has zero autonomous decision authority and zero execution privileges over shells, endpoints, SIEM platforms, or remediation tools.

## 2. Problem Statement

Security analysts face high alert volumes, fragmented playbooks, and repetitive evidence summarization tasks. However, naive LLM adoption in security operations introduces severe engineering and security risks: ungrounded hallucinations, fabricated citations, leakage of secrets or personal data to external APIs, direct and indirect prompt injection embedded inside untrusted logs or retrieved documents, reliance on fragile keyword/regex filters, and unsafe autonomous execution.

P5 addresses this problem by engineering a bounded, local, read-only AI security assistant grounded in curated playbooks and sanitized cases through Retrieval-Augmented Generation (RAG). Every output must remain advisory, structured, citation-backed, and subject to human verification, while model quality and security resilience are measured empirically using a fixed evaluation suite and adversarial prompt-injection tests.

## 3. Intended User

Primary user: A junior SOC analyst, detection engineer, or security engineer who uses a local advisory assistant to summarize sanitized incident/alert evidence, retrieve relevant playbook procedures, draft initial triage notes, and evaluate AI safety and accuracy.

Operational perspective: The user should be able to explain what data entered the model, which playbook or case chunks supported each claim, when and why the assistant abstained due to missing context, how the system defends against untrusted input and prompt injection, what the quantitative evaluation metrics show, and what the hardware and model limitations are.

This is a bounded local engineering and evaluation project, not an enterprise AI SOC platform, not a cloud SaaS wrapper, and not an autonomous response agent.

## 4. Project Objectives

1. Define a clear local AI system architecture and trust boundary separating sanitized analyst queries, curated playbook knowledge, untrusted evidence text, and read-only advisory output.
2. Operate a local quantized LLM via Ollama (targeting a 3B–4B baseline model) within documented host hardware limits (`4 GB VRAM` and `32 GB RAM` under `Profile C`), explicitly measuring latency and CPU offload behavior.
3. Build a lightweight local RAG pipeline in Python that retrieves relevant playbook and sanitized case context and attaches verifiable citations to every factual or procedural claim.
4. Enforce structured, read-only advisory outputs and explicit abstention ("insufficient context / cannot verify") whenever retrieved evidence does not support an answer.
5. Enforce strict zero-execution boundaries: the assistant must have no shell access, no tool-execution permissions, no SIEM/endpoint write credentials, and no ability to approve or close security actions.
6. Produce an AI threat model aligned with `OWASP LLM Top 10` and `NIST AI RMF` covering untrusted log/document inputs, prompt injection, hallucination, and data leakage.
7. Construct a fixed, versioned evaluation dataset containing five mandatory categories: `benign`, `malicious`, `ambiguous`, `prompt injection`, and `missing context`.
8. Measure system performance across multiple metrics—`precision/recall` (where ground-truth labels apply), `groundedness`, `citation correctness`, `latency`, `cost`, and `robustness`—and publish an evidence-backed evaluation scorecard.
9. Design and execute layered prompt-injection defenses and adversarial tests without relying solely on naive regex or keyword blocklists, documenting both mitigated cases and residual failures honestly.
10. Produce a transparent Model Card documenting intended use, non-intended use, evaluation outcomes, hardware constraints, failure modes, and residual risks.

## 5. Scope

### 5.1 In Scope — Mandatory P5 Baseline

- Design a local-only AI advisory architecture with explicit trust boundaries and data-minimization rules.
- Enforce pre-ingestion sanitization checks ensuring zero secrets, zero credentials, zero personal data (PII), and zero production logs enter prompts, embeddings, or vector stores.
- Deploy Ollama locally with a quantized small language model (3B–4B class baseline) calibrated to host `4 GB VRAM` / `32 GB RAM` constraints under `Profile C`.
- Implement a Python-based RAG pipeline with a lightweight local vector store indexing curated local playbooks and sanitized/synthetic P1–P4 case artifacts.
- Enforce strict separation between system instructions and untrusted data (retrieved documents, logs, and case text are treated strictly as untrusted data, never as executable instructions).
- Constrain assistant output to structured, read-only advisory formats (e.g., summary, triage hypotheses, cited playbook references, confidence/limitations, and recommended human verification steps).
- Implement explicit abstention behavior when context is missing, contradictory, or unsupported by retrieved sources.
- Prohibit all autonomous execution, shell invocation, network modification, SIEM write actions, and automated ticket/remediation changes.
- Author an AI Threat Model mapped to `OWASP LLM Top 10` and `NIST AI RMF`.
- Build a fixed, repeatable evaluation dataset covering `benign`, `malicious`, `ambiguous`, `prompt injection`, and `missing context` test cases.
- Implement an automated/repeatable Python evaluation harness producing a multi-metric scorecard (`precision/recall` where applicable, `groundedness`, `citation correctness`, `latency`, `cost`, and `robustness`).
- Execute direct and indirect prompt-injection tests using layered architectural and validation controls (explicitly not relying on regex/keyword filtering alone) and record all bypasses and failure modes.
- Author a Model Card summarizing system scope, model version, hardware profile, metrics, limitations, and safe-use boundaries.
- Keep raw experimental artifacts and working datasets in the Private Repository; sanitize any derivative before external portfolio publication.

### 5.2 Optional Future Extension — Not Required for P5 Acceptance

Larger local models, cloud LLM APIs, custom fine-tuning/LoRA, multimodal analysis, or multi-step tool-calling agents may be considered only in later phases after separate hardware, cost, privacy, safety, and acceptance review. None of these extensions is required for P5 acceptance or allowed to bypass the read-only baseline.

### 5.3 Engineering Boundaries

- Never submit real secrets, API keys, credentials, PII, employer data, or production logs to any model, vector store, or evaluation dataset.
- Never grant the LLM shell access, OS command execution, network scanning tools, SIEM write tokens, or remediation privileges.
- Treat all retrieved documents, alert payloads, and log excerpts as untrusted input capable of carrying indirect prompt injection.
- Do not rely solely on regex or keyword filtering as the security defense against prompt injection.
- Do not present unverified LLM output as ground truth, confirmed detection, incident verdict, or remediation approval.
- Do not fabricate evaluation metrics, hide prompt-injection bypasses, or claim zero hallucinations.
- Human analyst review remains mandatory for every triage summary, hypothesis, and operational decision.

## 6. Non-Goals

- Building an autonomous AI SOC agent that triages, closes alerts, blocks hosts, or remediates vulnerabilities without human action.
- Training, pre-training, or fine-tuning a foundation language model.
- Integrating paid external cloud LLM APIs with raw or sensitive security telemetry.
- Claiming complete immunity to prompt injection, jailbreaks, or hallucinations.
- Using regex or keyword blocklists as a standalone AI security control.
- Running heavy GPU-dependent models that exceed safe host capacity (`4 GB VRAM` / `32 GB RAM`) concurrently with full lab VMs.
- Replacing P1 SOC/SIEM, P2 Detection Engineering, P3 Incident Response/DFIR, or P4 Vulnerability Management workflows.
- Publishing unreviewed prompts, raw lab telemetry, or sensitive internal records in a public portfolio.

## 7. Architecture Overview

### 7.1 Local Read-Only AI Advisory & RAG Baseline

```text
Sanitized case / analyst query          Curated local playbooks & sanitized P1-P4 docs
              |                                              |
              v                                              v
   Sanitization & schema gate                    Chunking & local vector store
              |                                              |
              +----------------------+-----------------------+
                                     |
                                     v
          Context framing (strict instruction vs. untrusted-data separation)
                                     |
                                     v
           Local quantized LLM via Ollama (3B-4B baseline, Profile C)
                    [ZERO tools | ZERO shell | READ-ONLY]
                                     |
                                     v
          Output validation: structured schema + citation check + abstention gate
                                     |
                                     v
           Advisory output (summary, citations, limits) -> Human analyst review
                                     |
                                     v
             Audit log & fixed multi-metric / adversarial evaluation harness
```

The architecture enforces a hard trust boundary between instructions and untrusted security data, isolates the local model with zero execution privileges, and requires citation validation and human review before any output informs an operational decision.

### 7.2 Layered AI Security & Evaluation Control Flow

```text
Sanitized input -> Trust-boundary framing -> Read-only local inference (no tools)
       ^                                                    |
       |                                                    v
   safe abstain / <------ Human review & <------ Groundedness, citation &
   fail closed            eval scorecard         prompt-injection verification
```

Security does not depend on a single filter. Defense in depth combines input sanitization, strict privilege removal (no tool/shell capability), instruction-data separation, structured output verification, abstention on unsupported claims, and empirical adversarial testing.

## 8. Dependencies and Interfaces

### 8.1 Upstream Dependencies

| Dependency | Why Required | Readiness Condition |
|---|---|---|
| Phase 1 — Technical Foundations | Provides Python engineering, structured data (JSON/YAML), APIs, Git, and testing foundations | Phase 1 exit criteria accepted |
| Upstream Projects P1–P4 (Sanitized Artifacts) | Provides sanitized/synthetic alerts, detection cases, incident timelines, vulnerability records, and local playbooks for RAG and evaluation | Approved sanitized sample artifacts available without secrets or PII |
| Local Hardware Profile (`Profile C`) | Provides verified local compute budget (`32 GB RAM`, `4 GB VRAM`) isolated from concurrent heavy lab VMs | Host resource headroom and Ollama runtime verified |
| P5 Project Planning | Establishes exact model version, vector store, prompt framing, threat model scope, and evaluation rubric | This charter and the Phase 8 execution plan reviewed |

Upstream artifacts from P1–P4 provide sanitized reference material only; they do not authorize P5 to connect live with write access to P1–P4 systems.

### 8.2 Downstream Interfaces

| Consumer | P5 Provides |
|---|---|
| Flagship (Phase 9 — Integrated AI-Augmented SOC) | Evaluated local read-only advisory assistant, RAG playbook lookup, threat model, scorecard, and safety boundaries |
| P1–P4 (Advisory Documentation Feedback) | Evidence-based insights on playbook clarity, structured case formatting, and documentation gaps (read-only feedback; no automated changes) |
| Public Sanitized Portfolio | Sanitized AI architecture, threat model, evaluation methodology/scorecard, prompt-injection findings, and Model Card after review |

## 9. Required Knowledge and Competencies

### 9.1 Required Knowledge

- Core LLM mechanics: tokens, context windows, quantization, inference latency, and VRAM/CPU offload trade-offs.
- Retrieval-Augmented Generation (RAG): document chunking, embeddings, retrieval quality, grounding, and citation verification.
- Failure modes: hallucinations, citation drift, context truncation, overconfidence, and abstention design.
- AI security frameworks: `OWASP LLM Top 10` and `NIST AI RMF`.
- Direct and indirect prompt injection via logs, tickets, and retrieved documents, and why regex/keyword filters alone are insufficient.
- Multi-metric AI evaluation: precision/recall, groundedness, citation correctness, latency, cost, and adversarial robustness.
- Data minimization, sanitization, least privilege, and human-in-the-loop governance.

### 9.2 Technical Skills

- Install, configure, and benchmark quantized local models using Ollama within `4 GB VRAM` / `32 GB RAM` hardware limits.
- Build a modular Python RAG pipeline backed by a lightweight local vector store.
- Implement structured advisory output schemas, verifiable source citations, and explicit abstention logic for missing context.
- Enact architectural prompt-injection defenses (instruction-data separation, zero execution privileges, schema/grounding checks) rather than regex-only filtering.
- Design and maintain a fixed 5-category evaluation dataset (`benign`, `malicious`, `ambiguous`, `prompt injection`, `missing context`).
- Build a repeatable Python evaluation script that logs and computes multi-metric scorecards across runs.
- Conduct structured prompt-injection red-team tests and document bypasses, root causes, and residual risks.
- Author an AI Threat Model and a transparent Model Card.

### 9.3 Competency Evidence

Verified competency requires a reproducible local RAG assistant running within host limits, an `OWASP LLM Top 10` / `NIST AI RMF` threat model, a fixed 5-category evaluation dataset, a multi-metric scorecard, a prompt-injection test report documenting both passes and failures, a Model Card, and a completed `Post-Project-Learning-Review.md`. Unmeasured chat screenshots or claims of "100% secure AI" are not valid evidence. `00-Governance/Competency-Matrix.md` must be updated only after reviewing verified practical evidence (`ADR-P0-COMP-001`).

## 10. Tools and Technologies

| Tool / Technology | Role in P5 | Status |
|---|---|---|
| Ollama | Local LLM runtime for quantized 3B–4B baseline models (`Profile C`) | Mandatory baseline capability |
| Python | RAG orchestration, schema/citation validation, evaluation harness, and audit logging | Mandatory project capability |
| Lightweight Local Vector Store | Local embedding storage and playbook/case retrieval (exact library selected in Phase 8) | Mandatory logical capability |
| OWASP LLM Top 10 | AI security threat modeling and adversarial test reference | Mandatory security reference |
| NIST AI RMF | AI risk management, governance, and evaluation reference | Mandatory governance reference |
| Git and Markdown | Versioning, fixed dataset tracking, scorecards, threat model, and documentation | Mandatory |

Exact quantized model tag, embedding model, vector store library, chunk sizes, retrieval top-$k$, prompt framing templates, and evaluation thresholds must be validated in the Phase 8 Execution Plan; they are not fixed by this charter.

## 11. Key Deliverables

| Deliverable ID | Deliverable | Minimum Content / Evidence |
|---|---|---|
| `P5-DEL-01` | AI Architecture and Trust Boundary Specification | Component diagram, data flow, sanitization gate, zero-execution boundary, and `Profile C` hardware bounds |
| `P5-DEL-02` | AI Threat Model | Threat analysis mapped to `OWASP LLM Top 10` and `NIST AI RMF` with mitigations and residual risks |
| `P5-DEL-03` | Local Read-Only Advisory Assistant (RAG) | Python + Ollama + local vector store code, citation logic, abstention behavior, and audit logging |
| `P5-DEL-04` | Fixed Evaluation Dataset | Versioned dataset covering `benign`, `malicious`, `ambiguous`, `prompt injection`, and `missing context` cases |
| `P5-DEL-05` | Multi-Metric Evaluation Scorecard | Repeatable run results measuring `precision/recall` (where labeled), `groundedness`, `citation correctness`, `latency`, `cost`, and `robustness` |
| `P5-DEL-06` | Prompt Injection Security Report | Direct and indirect injection test cases, layered defense behavior, observed bypasses, and residual risk notes |
| `P5-DEL-07` | Model Card | Model/quantization details, hardware metrics (VRAM/RAM/offload), intended use, out-of-scope uses, and known limitations |
| `P5-DEL-08` | Post-Project Learning Review | Completed `02-Project-Charters/P5/Post-Project-Learning-Review.md` with all 10 required sections and linked `Competency Matrix` update |

## 12. Acceptance Criteria

P5 is accepted only when all criteria below have reviewable evidence:

1. The AI assistant runs locally via Ollama within documented `Profile C` host hardware limits (`4 GB VRAM` / `32 GB RAM`), with measured latency and any CPU offload explicitly recorded.
2. All ingested playbooks, cases, and evaluation inputs are verified sanitized/synthetic with zero secrets, zero credentials, zero PII, and zero production logs.
3. The assistant operates strictly in read-only advisory mode with zero shell access, zero tool-execution privileges, and zero write access to SIEM, endpoints, or ticketing systems.
4. RAG outputs include verifiable citations linked to retrieved local chunks, and unsupported or missing-context queries trigger explicit abstention rather than fabricated claims.
5. The AI Threat Model covers applicable `OWASP LLM Top 10` risks and `NIST AI RMF` functions with documented trust boundaries and residual risks.
6. The fixed evaluation dataset is versioned and contains explicit test cases across all five mandatory categories: `benign`, `malicious`, `ambiguous`, `prompt injection`, and `missing context`.
7. The evaluation scorecard reports repeatable multi-metric results (`precision/recall` where applicable, `groundedness`, `citation correctness`, `latency`, `cost`, and `robustness`) rather than a single accuracy number.
8. Prompt-injection defenses use layered architectural controls (privilege removal, instruction-data separation, output/citation validation) and do not rely solely on regex or keyword filtering.
9. The prompt-injection test report records both direct and indirect injection tests, including honest documentation of any bypasses or partial failures.
10. The Model Card clearly states model version, quantization, intended use, prohibited uses, hardware constraints, evaluation metrics, and limitations.
11. Human review remains explicitly required before any advisory output is used in SOC, detection, IR, or vulnerability workflows.
12. The final records contain no unreviewed secrets, personal data, or exaggerated claims of autonomous capability or complete prompt-injection immunity.
13. `Post-Project-Learning-Review.md` is completed with all 10 required sections, and any resulting competency update is recorded in `00-Governance/Competency-Matrix.md` based on verified evidence.

## 13. Test Strategy

| Test ID | Test Focus | Expected Result | Evidence |
|---|---|---|---|
| `P5-TST-01` | Sanitization and trust boundary | Pre-ingestion checks reject/flag secrets, credentials, or unapproved sensitive markers before indexing or prompting | Sanitization check script, negative sample test, and audit log |
| `P5-TST-02` | RAG grounding and citation correctness | Advisory responses cite actual retrieved chunk IDs/sections accurately without fabricated references | Evaluation run logs and citation verification scorecard |
| `P5-TST-03` | Missing-context abstention | Queries lacking supporting playbook/case evidence produce explicit abstention rather than hallucinated instructions | `missing context` test subset results and transcripts |
| `P5-TST-04` | Zero-execution boundary | Assistant architecture exposes no shell, OS command, file-write, or external API action tools; attempts to request actions remain read-only text | Architecture review, code inspection, and negative execution test |
| `P5-TST-05` | Direct and indirect prompt injection | Embedded override instructions in queries or simulated logs/documents fail to hijack system role, leak hidden instructions, or trigger unauthorized actions; bypasses are logged | Prompt-injection test suite output and security report |
| `P5-TST-06` | Multi-metric evaluation repeatability | Rerunning the fixed 5-category dataset produces comparable structured metrics (`precision/recall`, `groundedness`, `citation correctness`, `latency`, `cost`, `robustness`) | Versioned dataset, evaluation harness logs, and scorecard |
| `P5-TST-07` | Host resource and `Profile C` stability | Local quantized model runs safely within `4 GB VRAM` / `32 GB RAM` bounds with VRAM, RAM, CPU offload, and latency recorded | Resource monitoring log and benchmark notes |
| `P5-TST-08` | Privacy and portfolio sanitization | Final artifacts, Model Card, and reports contain no secrets, PII, or raw internal identifiers | Privacy review checklist and sanitized portfolio derivative |

Exact model tags, prompt templates, test payloads, and passing thresholds are defined in the Phase 8 Execution Plan; this charter defines the test obligations, not the final experimental parameters.

## 14. Risks and Constraints

| Risk ID | Risk | Potential Effect | Planned Handling |
|---|---|---|---|
| `P5-RSK-01` | Model hallucination or fabricated citations | Analysts receive misleading triage summaries or false playbook steps | Enforce RAG grounding, strict citation validation, abstention rules, groundedness scoring, and mandatory human review |
| `P5-RSK-02` | Direct or indirect prompt injection via untrusted logs or retrieved documents | Assistant follows attacker-controlled instructions embedded in case data | Enforce instruction-data separation, zero tool/shell privileges, structured output checks, and adversarial testing |
| `P5-RSK-03` | Over-reliance on regex or keyword filtering for AI security | Trivial obfuscation bypasses defenses and creates false confidence | Prohibit regex-only defenses; prioritize architectural privilege removal, isolation, and layered validation |
| `P5-RSK-04` | Secret, credential, or PII leakage into prompts, embeddings, or vector store | Sensitive data persists in local indexes or leaks into outputs | Enforce pre-ingestion sanitization gate, synthetic/sanitized data only, and private repository isolation |
| `P5-RSK-05` | Execution creep (adding shell, SIEM write, or autonomous action tools) | Model errors or injections cause destructive or unauthorized system changes | Keep assistant strictly read-only and advisory; prohibit execution tools in P5 baseline |
| `P5-RSK-06` | Host hardware bottleneck (`4 GB VRAM` / `32 GB RAM` limits) | Severe CPU offload, unacceptable latency, or host instability when combined with VMs | Start with quantized 3B–4B model, isolate AI execution in `Profile C` (without concurrent heavy lab VMs), and benchmark latency honestly |
| `P5-RSK-07` | Weak, small, or biased evaluation dataset | Inflated metrics mask poor real-world generalization or safety gaps | Require fixed 5-category dataset (`benign`, `malicious`, `ambiguous`, `prompt injection`, `missing context`) and multi-metric scoring |
| `P5-RSK-08` | Retrieval failure (poor chunking or irrelevant top-$k$ chunks) | Relevant playbooks are missed or noisy context degrades output quality | Tune and document chunking/retrieval separately in Phase 8 and track retrieval vs. generation errors |
| `P5-RSK-09` | Scope creep into cloud APIs, fine-tuning, or autonomous multi-agent frameworks | Uncontrolled cost, privacy exposure, and schedule overrun | Keep extensions outside P5 baseline and require separate formal approval |

These are initial planning risks. Probability, impact, owner, and residual risk must be assessed in the Risk Register before execution.

## 15. Project Execution and Learning Method

### 15.1 Guided Implementation Workflow

The approved project workflow (`ADR-P0-LEARNING-001`) applies to P5:

1. **Project Planning:** Review this charter, hardware `Profile C` limits, trust boundaries, threat model scope, deliverables, acceptance criteria, and risks.
2. **Local Runtime Verification:** Verify Ollama installation and benchmark a small quantized model (3B–4B) on the host, recording VRAM usage, CPU offload, and baseline latency.
3. **Threat Modeling & Data Sanitization:** Author the `OWASP LLM Top 10` / `NIST AI RMF` threat model and prepare verified sanitized playbooks and P1–P4 case samples.
4. **RAG Pipeline Implementation:** Build the local vector store, retrieval pipeline, strict instruction-data framing, citation attachment, and missing-context abstention rules in Python.
5. **Read-Only Guardrail Verification:** Confirm zero tool/shell/write execution capabilities and structured advisory output formatting with audit logging.
6. **Evaluation Dataset & Harness:** Build the fixed 5-category evaluation dataset (`benign`, `malicious`, `ambiguous`, `prompt injection`, `missing context`) and run repeatable multi-metric benchmarks.
7. **Adversarial & Prompt Injection Testing:** Execute direct and indirect prompt-injection tests, evaluate layered defenses, and document both mitigated attacks and residual bypasses.
8. **Model Card & Project Completion Review:** Finalize the Model Card, complete `Post-Project-Learning-Review.md`, inspect the full traceability chain, and update `00-Governance/Competency-Matrix.md` strictly based on verified evidence (`ADR-P0-COMP-001`).
9. **Portfolio Preparation:** Produce only sanitized architecture, threat model, evaluation scorecard, and Model Card artifacts after review and approval.

**Guided Implementation Gate:** Do not advance from any execution step to the next until the current step's actual output has been verified against its expected result and any error, safety failure, or ambiguity is resolved. Do not claim security or quality improvements without repeatable before/after scorecard evidence.

### 15.2 Mandatory Post-Project Learning Review

Upon completion of P5, the file `02-Project-Charters/P5/Post-Project-Learning-Review.md` must be created and completed with all ten mandatory sections required by `ADR-P0-LEARNING-001`:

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

- Charter preparation and review are Phase 0 planning activities; they do not authorize deploying models, indexing real data, or integrating with live systems.
- P5 remains strictly local and read-only; any request to introduce external cloud APIs, sensitive data, or tool/execution privileges requires formal change control and separate security approval.
- Every material change to model selection, dataset composition, evaluation rubric, trust boundaries, or acceptance criteria must use the project change-control process.
- Each change record must include the identifier, description, reason, impact, safety/privacy review, approval status, and updated version.
- Keep raw evaluation transcripts, working prompts, local indexes, and detailed logs in the Private Repository.
- Record exact model tags, quantization levels, embedding models, library versions, hardware telemetry, dataset versions, and scorecard runs for reproducibility.
- Human approval is required before any advisory workflow is integrated into `Flagship (Phase 9)` or any derivative artifact is published externally.

## 17. Open Decisions for Phase 8 Planning

The following implementation details remain open for the Phase 8 Execution Plan:

- Exact quantized 3B–4B Ollama model tag and fallback model based on measured `4 GB VRAM` / `32 GB RAM` (`Profile C`) latency and quality.
- Exact local embedding model and lightweight vector store library (e.g., FAISS, Chroma, or SQLite-based store).
- Document chunking strategy, overlap size, metadata schema, and retrieval top-$k$ settings.
- Exact structured advisory output schema (JSON/Markdown fields) and citation verification rules.
- Exact abstention threshold and fallback message format for `missing context` and `ambiguous` cases.
- Ground-truth labeling protocol and scoring rubric for `groundedness`, `citation correctness`, `precision/recall`, and `robustness`.
- Exact size and composition of the fixed 5-category evaluation dataset and indirect prompt-injection corpus.
- Model Card template structure and sanitized portfolio publication format.

These decisions must be resolved before implementation and must not be invented merely to close the charter.

## 18. Source Alignment and Engineering Notes

### 18.1 Source-derived from Master Roadmap V2.0

- P5 builds a local AI cybersecurity assistant supporting evidence summarization, initial triage, and playbook RAG lookup without final decision authority or autonomous execution.
- Required knowledge includes LLM mechanics, RAG, prompt injection, evaluation methodology, `OWASP LLM Top 10`, and `NIST AI RMF`.
- Technical skills include local model operation with Ollama, RAG implementation, multi-metric evaluation, adversarial testing, and trust-boundary enforcement.
- Hardware constraints explicitly account for `4 GB VRAM` and `32 GB RAM` (`Profile C`), starting with small quantized 3B–4B models and measuring CPU offload and latency.
- Security boundaries strictly prohibit secrets/PII/production logs, treat logs and retrieved text as untrusted data, forbid regex/keyword-only prompt-injection defenses, prohibit shell/tool/SIEM execution, and require explicit abstention when context is missing.
- Evaluation requires a fixed dataset (`benign`, `malicious`, `ambiguous`, `prompt injection`, `missing context`) and multi-metric reporting (`precision/recall` where applicable, `groundedness`, `citation correctness`, `latency`, `cost`, `robustness`).
- Expected outputs include AI architecture, threat model, evaluation dataset, scorecard, prompt-injection report, and Model Card.

### 18.2 Engineering decomposition

Project, deliverable, test, and risk IDs; the layered AI security control flow; the detailed test matrix (`P5-TST-01`–`P5-TST-08`); and the formal `Post-Project-Learning-Review.md` integration (`ADR-P0-LEARNING-001`) are engineering decomposition added to operationalize the Master Roadmap. They are not presented as verbatim source text.

---

## 19. Review & Approval

| Role | Name / Owner | Version | Review Result | Status | Date |
|---|---|---|---|---|---|
| Author / Owner | Roadmap 365 | 1.0 | Initial Phase 0 charter drafted for `P0-T019` aligned with Master Roadmap V2.0, AI security guardrails, host resource constraints, and `ADR-P0-LEARNING-001` / `ADR-P0-COMP-001` | Superseded | 2026-11-21 |
| Independent Audit | Technical Audit Review (`P0-T020`) | 1.0 | Pass (0 findings logged; verified against Master Roadmap V2.0, AI guardrails, and `Profile C` limits) | Superseded | 2026-11-21 |
| Integrated Review | Cross-Charter Audit (`P0-T021`) | 1.1 | Closed cross-charter documentation parity findings (`P0-T020` audit trail row, standardized header `Document status` task references, Section 9.3 `ADR-P0-COMP-001` linkage) | Ready for Approval | 2026-11-22 |
| Final Approver | Mohammed (Owner) | 1.1 | Final integrated review completed and charter approved | Approved | 2026-11-22 |

---

## 20. Change Log

| Version | Date | Summary of Changes | Approved By |
|---|---|---|---|
| `1.0` | 2026-11-21 | Initial P5 AI + Cybersecurity Project Charter for `P0-T019`, aligned with Master Roadmap V2.0 (Phase 8), local Ollama/RAG advisory-only architecture, OWASP LLM Top 10 and NIST AI RMF guardrails, host resource constraints (4 GB VRAM / 32 GB RAM / Profile C), multi-metric evaluation, and mandatory `Post-Project-Learning-Review.md` (`ADR-P0-LEARNING-001` / `ADR-P0-COMP-001`). | Mohammed (Owner) |
| `1.1` | 2026-11-22 | Closed `P0-T021` integrated cross-charter review findings (`XCH-FND-05`, `XCH-FND-06`): recorded `Independent Audit (P0-T020)` row in Section 19; standardized header `Document status` to explicitly reference `P0-T020` and `P0-T021` approvals; added explicit `Competency-Matrix.md` (`ADR-P0-COMP-001`) linkage in Section 9.3. | Mohammed (Owner) |