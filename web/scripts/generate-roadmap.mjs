import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const webRoot = path.resolve(here, '..')
const workspaceRoot = path.resolve(webRoot, '..')
const backlog = fs.readFileSync(path.join(workspaceRoot, '00-Governance', 'Backlog_v1.9.md'), 'utf8')
const tasks = []

for (const line of backlog.split(/\r?\n/)) {
  if (!line.trim().startsWith('| P0-T')) continue
  const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
  const [id, gate, deliverable, title, dependencies, priority, acceptance, status, evidence] = cells
  tasks.push({
    id: id.replace(/`/g, ''), phase: 'P0', gate, deliverable, title,
    dependencies: dependencies === '—' ? [] : dependencies.replace(/`/g, '').split(/,\s+/),
    priority: priority.replace(/^P(\d).*$/, 'P$1'), acceptance,
    status: status === 'Done' ? 'Done' : status,
    evidence: evidence?.replace(/`/g, '').split(/,\s+/) ?? [],
  })
}

const workPackages = [
  ['WP-01', 'Control & Alignment'], ['WP-02', 'Repository & Governance Setup'],
  ['WP-03', 'Work Planning Structure'], ['WP-04', 'Project Charters'],
  ['WP-05', 'Documentation & Templates System'], ['WP-06', 'Risk, Decision & Change Management'],
  ['WP-07', 'Competency & Evidence Framework'], ['WP-08', 'Quality & Acceptance Management'],
  ['WP-09', 'Gate G0 Assessment'], ['WP-10', 'Phase 1 Transition Readiness'],
]

const phases = [
  { id: 'P0', title: 'Governance & Planning', status: 'Done', progress: 100, gate: 'G0', gateStatus: 'Approved', link: '01-Phase-0-Execution/README.md', milestones: workPackages.map(([id, title]) => ({ id, title, status: 'Done', progress: 100 })) },
  { id: 'P1', title: 'SOC Lab & SIEM', status: 'Pending', progress: 0, gate: 'G1', gateStatus: 'Pending', link: '02-Project-Charters/P1/P1-SOC-Lab-SIEM-Charter.md', milestones: [{ id: 'P1-M1', title: 'ACT-P0-008 host hardening', status: 'Blocked', progress: 0 }] },
  { id: 'P2', title: 'Detection Engineering', status: 'Pending', progress: 0, gate: 'G2', gateStatus: 'Pending', link: '02-Project-Charters/P2/P2-Detection-Engineering-Charter.md', milestones: [{ id: 'P2-M1', title: 'P1 dependency', status: 'Blocked', progress: 0 }] },
  { id: 'P3', title: 'Incident Response & DFIR', status: 'Pending', progress: 0, gate: 'G3', gateStatus: 'Pending', link: '02-Project-Charters/P3/P3-Incident-Response-DFIR-Charter.md', milestones: [{ id: 'P3-M1', title: 'P2 dependency', status: 'Blocked', progress: 0 }] },
  { id: 'P4', title: 'Vulnerability Management & Automation', status: 'Pending', progress: 0, gate: 'G4', gateStatus: 'Pending', link: '02-Project-Charters/P4/P4-Vulnerability-Management-Automation-Charter.md', milestones: [{ id: 'P4-M1', title: 'P3 dependency', status: 'Blocked', progress: 0 }] },
  { id: 'P5', title: 'AI + Cybersecurity', status: 'Pending', progress: 0, gate: 'G5', gateStatus: 'Pending', link: '02-Project-Charters/P5/P5-AI-Cybersecurity-Charter.md', milestones: [{ id: 'P5-M1', title: 'P4 dependency', status: 'Blocked', progress: 0 }] },
]

const decisions = [
  ['ADR-P0-WBS-001', 'WBS and Backlog structure', 'P0', 'Approved', '2026-11-15', 'ADR', 'Maintain separate WBS and Backlog files linked through WP-ID and Task-ID.', '00-Governance/Decision-Register.md'],
  ['ADR-P0-CHARTERS-001', 'Project Charters', 'P0', 'Approved', '2026-11-15', 'Governance', 'Prepare five detailed charters and complete independent and integrated reviews.', '00-Governance/Decision-Register.md'],
  ['ADR-P0-BACKUP-002', 'Permanent hybrid backup strategy', 'P0', 'Approved', '2026-12-16', 'ADR', 'Use GitHub Private plus independent offline USB git bundles and sidecars.', '04-Risk-and-Decision-Management/ADRs/ADR-P0-BACKUP-002-Hybrid-Offline-USB-Git-Bundle-Strategy.md'],
  ['ADR-P0-SEC-001', 'Phased secrets protection', 'P0', 'Approved', '2026-12-14', 'Security', 'Use manual and fail-closed pre-commit gitleaks controls.', '05-Evidence-and-Quality/Pre-P1-ACT-P0-008-Hardening-Evidence.md'],
  ['ADR-P0-COMP-001', 'Competency validation model', 'P0', 'Approved', '2026-12-01', 'Governance', 'Separate self-assessment from verified practical evidence.', '00-Governance/Decision-Register.md'],
  ['ADR-P1-001', 'Host OS upgrade and Kali removal', 'P1', 'Approved', '2026-12-19', 'Host Readiness', 'Upgrade Windows 11 Pro and remove the Kali dual-boot safely.', '04-Risk-and-Decision-Management/ADRs/ADR-P1-001-Windows-11-Pro-Upgrade-and-Kali-Dual-Boot-Removal.md'],
  ['ADR-P1-002', 'Primary hypervisor and isolated router', 'P1', 'Approved', '2026-12-19', 'Host Readiness', 'Standardize on Microsoft Hyper-V with isolated virtual networking.', '04-Risk-and-Decision-Management/ADRs/ADR-P1-002-Hyper-V-Primary-Hypervisor-and-Isolated-Virtual-Router.md'],
  ['ADR-P1-003', 'Non-Git VM storage and SSD monitoring', 'P1', 'Approved', '2026-12-19', 'Host Readiness', 'Store VM assets on secondary NVMe with capacity and health controls.', '04-Risk-and-Decision-Management/ADRs/ADR-P1-003-Secondary-NVMe-VM-Storage-Path-and-SSD-Monitoring.md'],
]
const decisionRows = decisions.map((d) => ({ id: d[0], title: d[1], phase: d[2], status: d[3], date: d[4], category: d[5], summary: d[6], link: d[7] }))

for (const [id, title, phase] of [
  ['OTD-P1-004', 'P1 SIEM topology', 'P1'],
  ['OTD-P1-005', 'Optional Sentinel budget bounds', 'P1'],
  ['OTD-P1-006', 'P5 local LLM selection', 'P5'],
  ['OTD-P1-007', 'Authorized lab scan and test scope', 'P4'],
]) decisionRows.push({ id, title, phase, status: 'Open', date: '2026-12-13', category: 'Open Technical Decision', summary: 'Open technical readiness decision carried forward from the Phase 0 transition handoff.', link: '05-Evidence-and-Quality/Phase-0-Closure-Handoff.md' })

const gates = [
  { id: 'G0', title: 'Gate G0', status: 'Approved', date: '2026-12-13', link: '05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md' },
  { id: 'G1', title: 'Gate G1', status: 'Pending', date: null, link: '02-Project-Charters/P1/P1-SOC-Lab-SIEM-Charter.md' },
  { id: 'G2', title: 'Gate G2', status: 'Pending', date: null, link: '02-Project-Charters/P2/P2-Detection-Engineering-Charter.md' },
  { id: 'G3', title: 'Gate G3', status: 'Pending', date: null, link: '02-Project-Charters/P3/P3-Incident-Response-DFIR-Charter.md' },
  { id: 'G4', title: 'Gate G4', status: 'Pending', date: null, link: '02-Project-Charters/P4/P4-Vulnerability-Management-Automation-Charter.md' },
  { id: 'G5', title: 'Gate G5', status: 'Pending', date: null, link: '02-Project-Charters/P5/P5-AI-Cybersecurity-Charter.md' },
]

const roadmap = { project: 'Master_Roadmap_V4', title: 'Master Roadmap V2.0', subtitle: 'Roadmap 365 - Cyber Defense + AI Engineering', updated: '2026-12-20', baseline: 'Master Roadmap V2.0 - Engineering Baseline', phases, gates, tasks, decisions: decisionRows }
fs.mkdirSync(path.join(webRoot, 'src', 'data'), { recursive: true })
fs.writeFileSync(path.join(webRoot, 'src', 'data', 'roadmap.json'), JSON.stringify(roadmap, null, 2))
