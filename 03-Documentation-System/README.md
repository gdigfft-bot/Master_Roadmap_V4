# 03 - Documentation System | نظام التوثيق

## 1. Purpose | الغرض

This directory contains the controlled documentation architecture standard, immutable reusable master templates, non-sensitive synthetic validation samples, and read-only archived documentation baselines for **Master Roadmap V2.0** (`DEL-P0-006`).

## 2. Documentation Components | مكونات التوثيق

- `Documentation-System-Architecture.md` (`DOC-P0-SYS-001`, `V1.2`, `Approved`, commit `d9b443a`) - Authoritative repository taxonomy, ID grammar, lifecycle states, classification rules, and SSOT map
- `Templates/` (`Approved`, `UTF-8` without BOM):
  - `Daily-Experiment-Log-Template.md` (`DOC-P0-TPL-001`, `V1.1`)
  - `Weekly-Review-Template.md` (`DOC-P0-TPL-002`, `V1.1`)
  - `ADR-Template.md` (`DOC-P0-TPL-003`, `V1.2`)
  - `Risk-Register-Template.md` (`DOC-P0-TPL-004`, `V1.2`)
  - `Test-Case-Template.md` (`DOC-P0-TPL-005`, `V1.2`)
  - `Incident-Case-Template.md` (`DOC-P0-TPL-006`, `V1.2`)
  - `Post-Project-Learning-Review-Template.md` (`DOC-P0-TPL-007`, `V1.1`)
- `Samples/` - Non-sensitive synthetic template validation pack (`Sample-WP05-Templates-Validation-2026-11-25.md`, `DOC-P0-SMP-001`, `V1.1`, `Approved`)
- `Archive/` - Read-only superseded baselines (`10` historical snapshots preserving pre-`dabea04` and pre-Wave 3 approved baselines under `CHG-P0-003`)

**SSOT Boundary Note:** Live operational logs, active risk/decision registers, and execution evidence are never stored in this directory.

## 3. Documentation Principles | مبادئ التوثيق

- Strict `SSOT` separation, unique non-reusable IDs, and `V<major>.<minor>` version control
- Master template immutability (never edit approved templates silently during operational instantiation)
- Read-only `Archive/` preservation prior to promoting revised baselines
- `Private` default classification (`P0-T009`), `UTF-8` without BOM, and `ISO 8601-1:2019` dates/timestamps

## 4. Execution Boundary | حدود التنفيذ

This directory establishes controlled documentation standards and reusable templates during Phase 0. It does not authorize technical implementation of Phase 1 or Projects `P1`-`P5` before Gate `G0` approval.

## 5. Status | الحالة

Active - Documentation Architecture (`V1.2`), Seven Controlled Templates (`UTF-8` without BOM), Validation Sample (`V1.1`), and Read-Only Archive Maintained (`DEL-P0-006`; Remediated under `CHG-P0-003`, commit `d9b443a`; Gate `G0` Not Passed - Technical Implementation Prohibited).
