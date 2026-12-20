# 02 - Project Charters | مواثيق المشاريع

## 1. Purpose | الغرض

This directory contains the five approved formal Project Charters (`DEL-P0-005`) defining technical scope, constraints, deliverables, and acceptance criteria for **Master Roadmap V2.0**, and serves as the canonical post-G0 location for per-project `Post-Project-Learning-Review.md` records (`DOC-P0-SYS-001 V1.2`, Section 5 Row 15).

## 2. Projects | المشاريع

- `P1/P1-SOC-Lab-SIEM-Charter.md` (`v1.3`, `Approved`; prior snapshots preserved read-only in `P1/Archive/`) - SOC Lab & SIEM
- `P2/P2-Detection-Engineering-Charter.md` (`v1.2`, `Approved`) - Detection Engineering
- `P3/P3-Incident-Response-DFIR-Charter.md` (`v1.2`, `Approved`) - Incident Response & DFIR
- `P4/P4-Vulnerability-Management-Automation-Charter.md` (`v1.2`, `Approved`) - Vulnerability Management & Automation
- `P5/P5-AI-Cybersecurity-Charter.md` (`v1.1`, `Approved`) - AI + Cybersecurity

## 3. Charter Requirements | متطلبات المواثيق

Each approved Project Charter defines:
- Problem Statement and Objectives
- Scope, Non-Goals, and Intended Users
- Cross-Project Dependencies and `Profile C` Hardware Constraints (`32 GB RAM / 4 GB VRAM`, `600 GB SSD`)
- Planned Architecture, Deliverables, and Acceptance Criteria
- Risks, Security Controls, and `Post-Project-Learning-Review.md` (`ADR-P0-LEARNING-001`) / Competency linkage (`ADR-P0-COMP-001`)
- Relationship to the Final Integrated Platform (`Flagship`)

## 4. Execution Boundary | حدود التنفيذ

- Classification defaults to `Private` (`P0-T009`).
- Approving Project Charters (`DEL-P0-005`) establishes planning baselines only and **does not authorize** technical implementation, lab deployment, or VM provisioning for Projects `P1`-`P5` during Phase 0.
- Technical execution may begin only after formal `Approved` Gate `G0` sign-off (`P0-T040`) and `WP-10` transition completion (`P0-T041`-`P0-T042`).

## 5. Status | الحالة

Active - All Five Project Charters Approved (`DEL-P0-005`: `P1 v1.3`, `P2-P4 v1.2`, `P5 v1.1`; commits `19295fb`, `303f5c7`; Gate `G0` Not Passed - Technical Implementation of `P1`-`P5` Strictly Prohibited).
