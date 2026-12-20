# 06 - Project Management | إدارة المشاريع

## 1. Purpose | الغرض

This directory is the designated Single Source of Truth (SSOT) home for operational execution schedules, milestone/progress tracking, and recurring execution logs (`Daily-Logs/` and `Weekly-Reviews/`) for **Master Roadmap V2.0** (`DOC-P0-SYS-001 V1.2`, Section 4.3 and Section 5 Rows 8-9).

## 2. Management Components | مكونات الإدارة

Planned operational tracking components provisioned when active post-G0 execution starts:
- `Daily-Logs/` *(Deferred until Post-Gate G0)* - Daily Experiment Log instances (`DELOG-<YYYY-MM-DD>-<Scope>.md`, instantiated from `DOC-P0-TPL-001`)
- `Weekly-Reviews/` *(Deferred until Post-Gate G0)* - Weekly Review instances (`WREV-<YYYY>-W<WW>.md`, instantiated from `DOC-P0-TPL-002`)
- Execution Schedules, Milestone Tracking, and Progress Reports *(Post-Gate G0)*

**SSOT Boundary Note:** Authoritative Phase 0 `WBS` (`WBS_v1.4.md`) and `Backlog` (`Backlog_v1.7.md`) baselines reside exclusively in `00-Governance/` and are not duplicated here.

## 3. Management Principles | مبادئ الإدارة

- Operational logs are instantiated from approved templates in `03-Documentation-System/Templates/` without modifying master templates.
- All progress claims must link to verifiable evidence and follow `ISO 8601-1:2019` dates and week tokens (`YYYY-W<WW>`).
- Scope or schedule baseline changes follow `GOV-P0-PRC-001`.
- Classification defaults to `Private` (`P0-T009`).

## 4. Execution Boundary | حدود التنفيذ

During Phase 0, no operational technical-project tracking logs (`Daily-Logs/` or `Weekly-Reviews/`) are provisioned or active. Operational project tracking and technical implementation of Phase 1 and Projects `P1`-`P5` remain strictly prohibited until formal `Approved` Gate `G0` sign-off (`P0-T040`) and `WP-10` completion (`P0-T041`-`P0-T042`).

## 5. Status | الحالة

Active Governance Boundary - Operational Tracking Deferred Until Post-Gate `G0` Execution (SSOT boundary aligned `2026-12-10` under `CHG-P0-004`; zero active daily/weekly logs provisioned in Phase 0; Gate `G0` Not Passed - Phase 1 / `P1`-`P5` Strictly Prohibited).
