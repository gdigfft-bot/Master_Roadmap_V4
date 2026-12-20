import { isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HashRouter, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Fuse from 'fuse.js'
import mermaid from 'mermaid'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import {
  Archive, ChevronDown, ChevronRight, CircleDot, Clock3,
  FileText, LayoutDashboard, Menu, Moon, Search,
  Sun, TableProperties, X, CheckCircle2, Download,
  Upload, RotateCcw, ExternalLink, Folder, PanelLeftClose,
} from 'lucide-react'
import roadmapData from './data/roadmap.json'

type Task = {
  id: string; phase: string; gate: string; deliverable: string; title: string;
  dependencies: string[]; priority: string; acceptance: string; status: string; evidence: string[]
}
type Decision = {
  id: string; title: string; phase: string; status: string; date: string;
  category: string; summary: string; link: string
}
type Roadmap = typeof roadmapData

const roadmap = roadmapData as Roadmap
const rawDocs = import.meta.glob('./content/docs/**/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function slugFromPath(path: string) {
  return path.replace(/^.*content\/docs\//, '').replace(/\.md$/, '').replaceAll('\\', '/')
}

function firstH1(markdown: string) {
  return markdown.match(/^#\s+(.+)$/m)?.[1]?.trim()
}

function parseFrontmatter(markdown: string) {
  if (!markdown.startsWith('---')) return { data: {} as Record<string, string>, body: markdown }
  const end = markdown.indexOf('\n---', 3)
  if (end < 0) return { data: {} as Record<string, string>, body: markdown }
  const block = markdown.slice(3, end).trim()
  const data: Record<string, string> = {}
  for (const line of block.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z]+):\s*(.*)$/)
    if (match) data[match[1]] = match[2].replace(/^["']|["']$/g, '')
  }
  return { data, body: markdown.slice(end + 4).trimStart() }
}

const docEntries = Object.entries(rawDocs).map(([path, raw]) => {
  const slug = slugFromPath(path)
  const parsed = parseFrontmatter(raw)
  const filename = slug.split('/').pop() ?? slug
  const firstHeading = firstH1(parsed.body)
  const title = parsed.data.title || firstHeading || filename
  const strippedBody = firstHeading
    ? parsed.body.replace(/^#\s+.+(?:\r?\n|$)/, '').trimStart()
    : parsed.body
  return {
    path, slug, raw, body: strippedBody,
    title,
    category: parsed.data.category || slug.split('/')[0] || 'General',
    phase: parsed.data.phase,
    status: parsed.data.status,
    updated: parsed.data.updated,
  }
})

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase()
  const color = normalized.includes('approved') || normalized === 'done' || normalized === 'pass'
    ? 'status-success' : normalized.includes('blocked') || normalized.includes('fail')
      ? 'status-danger' : normalized.includes('review') || normalized.includes('progress')
        ? 'status-warning' : 'status-neutral'
  return <span className={`status-badge ${color}`}>{status}</span>
}

function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`panel ${className}`}>{children}</section>
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = [
    { to: '/', label: 'Command Dashboard', icon: LayoutDashboard },
    { to: '/tracker', label: 'Task Tracker', icon: TableProperties },
    { to: '/governance', label: 'Governance Registry', icon: Archive },
    { to: '/docs', label: 'Documentation', icon: FileText },
  ]
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><CircleDot size={18} /></div>
          <div><strong>Master_Roadmap_V4</strong><span>Engineering Control Center</span></div>
          <button className="icon-button sidebar-close" onClick={onClose}><X size={18} /></button>
        </div>
        <nav className="nav-list">
          {items.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={onClose}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="live-dot" /> Baseline <b>V2.0</b>
        </div>
      </aside>
    </>
  )
}

function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const items = useMemo(() => {
    const docs = docEntries.map((d) => ({ title: d.title, type: 'Doc', meta: d.slug, path: `/docs/${encodeURIComponent(d.slug)}` }))
    const phases = roadmap.phases.map((p) => ({ title: p.title, type: 'Phase', meta: p.id, path: '/' }))
    const gates = roadmap.gates.map((g) => ({ title: g.title, type: 'Gate', meta: g.status, path: '/' }))
    const decisions = roadmap.decisions.map((d) => ({ title: d.title, type: d.category, meta: d.id, path: '/governance' }))
    const tasks = roadmap.tasks.map((t) => ({ title: t.title, type: 'Task', meta: t.id, path: '/tracker' }))
    return [...docs, ...phases, ...gates, ...decisions, ...tasks]
  }, [])
  const results = useMemo(() => {
    if (!query.trim()) return items.slice(0, 12)
    return new Fuse(items, { keys: ['title', 'meta', 'type'], threshold: .35 }).search(query).map((r) => r.item).slice(0, 12)
  }, [items, query])
  useEffect(() => {
    if (open) { setQuery(''); setSelected(0); setTimeout(() => inputRef.current?.focus(), 0) }
  }, [open])
  useEffect(() => setSelected(0), [query])
  if (!open) return null
  const run = (path: string) => { onClose(); navigate(path) }
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="command-modal" onMouseDown={(event) => event.stopPropagation()}>
        <div className="command-input">
          <Search size={18} />
          <input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') { event.preventDefault(); setSelected((selected + 1) % Math.max(results.length, 1)) }
              if (event.key === 'ArrowUp') { event.preventDefault(); setSelected((selected - 1 + results.length) % Math.max(results.length, 1)) }
              if (event.key === 'Enter' && results[selected]) run(results[selected].path)
              if (event.key === 'Escape') onClose()
            }} placeholder="Search docs, phases, decisions, tasks..." />
          <kbd>ESC</kbd>
        </div>
        <div className="command-results">
          {results.map((item, index) => (
            <button key={`${item.type}-${item.meta}-${index}`} className={index === selected ? 'selected' : ''}
              onMouseEnter={() => setSelected(index)} onClick={() => run(item.path)}>
              <span className="command-icon">{item.type === 'Doc' ? <FileText size={16}/> : <CircleDot size={16}/>}</span>
              <span><strong>{item.title}</strong><small>{item.meta}</small></span>
              <em>{item.type}</em>
            </button>
          ))}
          {results.length === 0 && <div className="empty-state">No matching records</div>}
        </div>
      </div>
    </div>
  )
}

function Header({ onMenu, onPalette }: { onMenu: () => void; onPalette: () => void }) {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])
  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenu}><Menu size={19}/></button>
      <button className="palette-trigger" onClick={onPalette}><Search size={15}/><span>Search command center</span><kbd>Ctrl K</kbd></button>
      <div className="topbar-actions">
        <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle theme">
          {dark ? <Sun size={17}/> : <Moon size={17}/>}
        </button>
        <a className="icon-button" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Repository"><ExternalLink size={17}/></a>
      </div>
    </header>
  )
}

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false)
        setPaletteOpen(false)
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
  return (
    <HashRouter>
      <div className="app-shell">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="main-shell">
          <Header onMenu={() => setSidebarOpen(true)} onPalette={() => setPaletteOpen(true)} />
          <main className="content">
            <Routes>
              <Route path="/" element={<Dashboard/>}/>
              <Route path="/tracker" element={<Tracker/>}/>
              <Route path="/decisions" element={<Decisions/>}/>
              <Route path="/governance" element={<Decisions/>}/>
              <Route path="/docs" element={<Docs/>}/>
              <Route path="/docs/:slug" element={<Docs/>}/>
              <Route path="*" element={<Dashboard/>}/>
            </Routes>
          </main>
        </div>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    </HashRouter>
  )
}

function Dashboard() {
  const [expanded, setExpanded] = useState<string | null>('P0')
  const doneTasks = roadmap.tasks.filter((task) => task.status === 'Done').length
  const donePhases = roadmap.phases.filter((phase) => phase.status === 'Done').length
  const overallProgress = Math.round(
    roadmap.phases.reduce((total, phase) => total + phase.progress, 0) / roadmap.phases.length
  )
  const approved = roadmap.decisions.filter((decision) => decision.status.toLowerCase().includes('approved')).length
  const open = roadmap.decisions.filter((decision) => decision.status.toLowerCase() === 'open').length
  const folderCount = new Set(docEntries.map((doc) => doc.category)).size
  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">CONTROL / OVERVIEW</p><h1>Command Dashboard</h1></div>
        <div className="heading-meta"><Clock3 size={15}/> Updated {roadmap.updated}</div>
      </div>
      <div className="kpi-grid">
        <Card><div className="kpi-label">Overall completion</div><div className="kpi-row"><strong>{overallProgress}%</strong><CheckCircle2 size={20}/></div><div className="progress-track"><span style={{ width: `${overallProgress}%` }}/></div><p>Phase 0: {doneTasks}/{roadmap.tasks.length} tasks complete</p></Card>
        <Card><div className="kpi-label">Phases / gates</div><div className="kpi-row"><strong>{donePhases}/{roadmap.phases.length}</strong><CircleDot size={20}/></div><p>{roadmap.gates.filter((g) => g.status === 'Approved').length}/{roadmap.gates.length} gates approved</p></Card>
        <Card><div className="kpi-label">Decisions</div><div className="kpi-row"><strong>{approved}<small> accepted</small></strong><Archive size={20}/></div><p>{open} open technical decisions</p></Card>
        <Card><div className="kpi-label">Indexed documents</div><div className="kpi-row"><strong>{docEntries.length}</strong><FileText size={20}/></div><p>Synced Markdown files · {folderCount} categories</p></Card>
      </div>
      <div className="dashboard-grid">
        <Card className="roadmap-card">
          <div className="panel-heading"><div><p className="eyebrow">EXECUTION</p><h2>Phase & Gate Roadmap</h2></div></div>
          <div className="phase-list">
            {roadmap.phases.map((phase) => (
              <div className="phase-item" key={phase.id}>
                <button className="phase-summary" onClick={() => setExpanded(expanded === phase.id ? null : phase.id)}>
                  <div className="phase-id">{phase.id === 'Phase 0' ? 'P0' : phase.id}</div>
                  <div className="phase-title"><strong>{phase.title}</strong><span>{phase.gate} · {phase.milestones.length} milestones</span></div>
                  <StatusBadge status={phase.gateStatus}/>
                  <div className="phase-progress"><span>{phase.progress}%</span><div className="progress-track"><span style={{ width: `${phase.progress}%` }}/></div></div>
                  {expanded === phase.id ? <ChevronDown size={17}/> : <ChevronRight size={17}/>}
                </button>
                {expanded === phase.id && (
                  <div className="milestone-list">
                    {phase.milestones.map((milestone) => (
                      <div className="milestone" key={milestone.id}>
                        <span className="milestone-node"/><code>{milestone.id}</code>
                        <span>{milestone.title}</span><StatusBadge status={milestone.status}/>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
        <div className="focus-column">
          <Card>
            <div className="panel-heading"><div><p className="eyebrow">ACTIVE FOCUS</p><h2>Phase 0 Closure</h2></div><StatusBadge status="Approved"/></div>
            <div className="focus-list">
              {roadmap.tasks.filter((task) => task.phase === 'P0' || task.phase === 'Phase 0').slice(-5).map((task) => (
                <NavLink to="/tracker" className="focus-item" key={task.id}><code>{task.id}</code><span>{task.title}</span><CheckCircle2 size={15}/></NavLink>
              ))}
            </div>
          </Card>
          <Card>
            <div className="panel-heading"><div><p className="eyebrow">PINNED</p><h2>Key Documents</h2></div></div>
            <div className="doc-links">
              {[
                ['00-Governance/Backlog_v1.9.md', 'Active backlog'],
                ['05-Evidence-and-Quality/Phase-0-Gate-G0-Decision.md', 'Gate G0 decision'],
                ['05-Evidence-and-Quality/Phase-0-Closure-Handoff.md', 'Phase 1 handoff'],
                ['00-Governance/Decision-Register.md', 'Decision register'],
              ].map(([link, title]) => <NavLink key={link} to={`/docs/${encodeURIComponent(link.replace(/\.md$/, '').replaceAll('/', '/'))}`}><FileText size={16}/><span>{title}</span><ChevronRight size={15}/></NavLink>)}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

type TaskEdit = { status: string; notes: string; done: boolean }

function Tracker() {
  const [edits, setEdits] = useState<Record<string, TaskEdit>>(() => {
    try { return JSON.parse(localStorage.getItem('roadmap-task-state') || '{}') } catch { return {} }
  })
  const [phase, setPhase] = useState('All')
  const [gate, setGate] = useState('All')
  const [status, setStatus] = useState('All')
  const [priority, setPriority] = useState('All')
  const [search, setSearch] = useState('')
  useEffect(() => localStorage.setItem('roadmap-task-state', JSON.stringify(edits)), [edits])
  const merge = (task: Task) => ({ status: edits[task.id]?.status || task.status, notes: edits[task.id]?.notes || '', done: edits[task.id]?.done ?? task.status === 'Done' })
  const filtered = roadmap.tasks.filter((task) => {
    const merged = merge(task)
    return (phase === 'All' || task.phase === phase) && (gate === 'All' || task.gate === gate)
      && (status === 'All' || merged.status === status) && (priority === 'All' || task.priority === priority)
      && (!search || `${task.id} ${task.title}`.toLowerCase().includes(search.toLowerCase()))
  })
  const update = (task: Task, patch: Partial<TaskEdit>) => setEdits((current) => {
    const base = merge(task)
    return { ...current, [task.id]: { ...base, ...patch } }
  })
  const exportState = () => {
    const blob = new Blob([JSON.stringify(edits, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a')
    anchor.href = url; anchor.download = 'master-roadmap-state.json'; anchor.click(); URL.revokeObjectURL(url)
  }
  const importState = () => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = 'application/json'
    input.onchange = () => {
      const file = input.files?.[0]; if (!file) return
      file.text().then((text) => { try { setEdits(JSON.parse(text)) } catch { alert('Invalid JSON state') } })
    }
    input.click()
  }
  const statuses = ['Todo', 'In Progress', 'Done', 'Blocked']
  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">WORK MANAGEMENT</p><h1>Task & Progress Tracker</h1></div>
        <div className="toolbar">
          <button onClick={exportState}><Download size={15}/>Export State</button>
          <button onClick={importState}><Upload size={15}/>Import State</button>
          <button onClick={() => setEdits({})}><RotateCcw size={15}/>Reset Baseline</button>
        </div>
      </div>
      <Card className="filters">
        <label><span>Search</span><div className="input-with-icon"><Search size={15}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Task ID or title"/></div></label>
        <label><span>Phase</span><select value={phase} onChange={(e) => setPhase(e.target.value)}><option>All</option>{[...new Set(roadmap.tasks.map((t) => t.phase))].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label><span>Gate</span><select value={gate} onChange={(e) => setGate(e.target.value)}><option>All</option>{[...new Set(roadmap.tasks.map((t) => t.gate))].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label><span>Status</span><select value={status} onChange={(e) => setStatus(e.target.value)}><option>All</option>{statuses.map((v) => <option key={v}>{v}</option>)}</select></label>
        <label><span>Priority</span><select value={priority} onChange={(e) => setPriority(e.target.value)}><option>All</option>{['P0', 'P1', 'P2', 'P3'].map((v) => <option key={v}>{v}</option>)}</select></label>
      </Card>
      <Card className="task-table-card">
        <div className="table-meta"><span>{filtered.length} tasks</span><span>{filtered.filter((t) => merge(t).status === 'Done').length} complete</span></div>
        <div className="task-table">
          {filtered.map((task) => {
            const merged = merge(task)
            return (
              <div className="task-row" key={task.id}>
                <label className="task-check"><input type="checkbox" checked={merged.done} onChange={(e) => update(task, { done: e.target.checked, status: e.target.checked ? 'Done' : 'Todo' })}/><span/></label>
                <div className="task-main"><div><code>{task.id}</code><StatusBadge status={task.priority}/></div><strong>{task.title}</strong><small>{task.deliverable} · {task.gate}</small></div>
                <select className="task-status" value={merged.status} onChange={(e) => update(task, { status: e.target.value, done: e.target.value === 'Done' })}>
                  {statuses.map((v) => <option key={v}>{v}</option>)}
                </select>
                <input className="task-note" value={merged.notes} onChange={(e) => update(task, { notes: e.target.value })} placeholder="Personal note..."/>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

function Decisions() {
  const [query, setQuery] = useState('')
  const [phase, setPhase] = useState('All')
  const [status, setStatus] = useState('All')
  const [selected, setSelected] = useState<Decision | null>(null)
  const filtered = roadmap.decisions.filter((decision) =>
    (phase === 'All' || decision.phase === phase) && (status === 'All' || decision.status === status)
    && (!query || `${decision.id} ${decision.title} ${decision.summary}`.toLowerCase().includes(query.toLowerCase()))
  )
  const statusOptions = [...new Set(roadmap.decisions.map((d) => d.status))]
  return (
    <div className="page">
      <div className="page-heading"><div><p className="eyebrow">CONTROL RECORDS</p><h1>Architecture & Governance Registry</h1></div></div>
      <Card className="filters">
        <label><span>Search</span><div className="input-with-icon"><Search size={15}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="ID, title, or summary"/></div></label>
        <label><span>Phase</span><select value={phase} onChange={(e) => setPhase(e.target.value)}><option>All</option>{[...new Set(roadmap.decisions.map((d) => d.phase))].map((v) => <option key={v}>{v}</option>)}</select></label>
        <label><span>Status</span><select value={status} onChange={(e) => setStatus(e.target.value)}><option>All</option>{statusOptions.map((v) => <option key={v}>{v}</option>)}</select></label>
      </Card>
      <Card className="registry-card">
        <div className="mobile-registry-cards">
          {filtered.map((decision) => (
            <button className="mobile-registry-card" key={decision.id} onClick={() => setSelected(decision)}>
              <div><code>{decision.id}</code><StatusBadge status={decision.status}/></div>
              <strong>{decision.title}</strong>
              <span><b>Phase</b> {decision.phase}</span>
              <time>{decision.date}</time>
            </button>
          ))}
        </div>
        <div className="registry-table">
          <div className="registry-head"><span>ID</span><span>Title</span><span>Phase</span><span>Status</span><span>Date</span></div>
          {filtered.map((decision) => (
            <button className="registry-row" key={decision.id} onClick={() => setSelected(decision)}>
              <code>{decision.id}</code><strong>{decision.title}</strong><span>{decision.phase}</span><StatusBadge status={decision.status}/><time>{decision.date}</time>
            </button>
          ))}
        </div>
      </Card>
      {selected && (
        <>
          <button className="drawer-backdrop" onClick={() => setSelected(null)} aria-label="Close detail"/>
          <aside className="detail-drawer">
            <div className="drawer-heading"><div><p className="eyebrow">{selected.category}</p><h2>{selected.id}</h2></div><button className="icon-button" onClick={() => setSelected(null)}><X size={18}/></button></div>
            <h3>{selected.title}</h3><StatusBadge status={selected.status}/>
            <dl><div><dt>Phase</dt><dd>{selected.phase}</dd></div><div><dt>Date</dt><dd>{selected.date}</dd></div><div><dt>Category</dt><dd>{selected.category}</dd></div></dl>
            <p className="drawer-summary">{selected.summary}</p>
            <NavLink className="open-doc" to={`/docs/${encodeURIComponent(selected.link.replace(/\.md$/, ''))}`}>Open Markdown document <ExternalLink size={15}/></NavLink>
          </aside>
        </>
      )}
    </div>
  )
}

function MermaidBlock({ source }: { source: string }) {
  const [svg, setSvg] = useState('')
  const id = useRef(`mermaid-${Math.random().toString(36).slice(2)}`)
  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'default',
      securityLevel: 'loose',
    })
    let active = true
    mermaid.render(id.current, source).then((result) => {
      if (active) setSvg(result.svg)
    }).catch(() => {
      if (active) setSvg('<p class="mermaid-error">Unable to render Mermaid diagram</p>')
    })
    return () => { active = false }
  }, [source])
  return <div className="mermaid" dangerouslySetInnerHTML={{ __html: svg }} />
}

function CodeBlock({ className, children }: { className?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false)
  const language = className?.replace('language-', '') || 'text'
  const code = String(children).replace(/\n$/, '')
  if (language === 'mermaid') return <MermaidBlock source={code}/>
  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true); setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="code-block">
      <div className="code-toolbar"><span>{language}</span><button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></div>
      <SyntaxHighlighter language={language} style={oneDark} customStyle={{ margin: 0, background: 'transparent', fontSize: 13 }}>{code}</SyntaxHighlighter>
    </div>
  )
}

function InlineCode({ children }: { children?: ReactNode }) {
  return <code className="markdown-inline-code">{children}</code>
}

function PreBlock({ children }: { children?: ReactNode }) {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    return <CodeBlock className={children.props.className}>{children.props.children}</CodeBlock>
  }
  return <pre>{children}</pre>
}

type TreeNode = { name: string; path: string; children: TreeNode[]; doc?: (typeof docEntries)[number] }

function buildTree(entries: typeof docEntries): TreeNode[] {
  const root: TreeNode[] = []
  for (const doc of entries) {
    const parts = doc.slug.split('/')
    let level = root
    let currentPath = ''
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i]; currentPath = currentPath ? `${currentPath}/${part}` : part
      const isFile = i === parts.length - 1
      let node = level.find((item) => item.name === part)
      if (!node) {
        node = { name: part, path: currentPath, children: [], doc: isFile ? doc : undefined }
        level.push(node)
      }
      level = node.children
    }
  }
  return root
}

function DocTree({ nodes, depth = 0, activeSlug, expanded, toggleExpanded, onNavigate }: {
  nodes: TreeNode[]; depth?: number; activeSlug: string; expanded: Set<string>; toggleExpanded: (path: string) => void; onNavigate?: () => void
}) {
  return (
    <div className="doc-tree">
      {nodes.map((node) => {
        const isFolder = node.children.length > 0
        const isExpanded = expanded.has(node.path)
        return (
          <div key={node.path}>
            {isFolder ? (
              <>
                <button className="tree-folder" style={{ paddingLeft: 10 + depth * 10 }} onClick={() => toggleExpanded(node.path)}>
                  {isExpanded ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}<Folder size={14}/><span>{node.name}</span>
                </button>
                {isExpanded && <DocTree nodes={node.children} depth={depth + 1} activeSlug={activeSlug} expanded={expanded} toggleExpanded={toggleExpanded} onNavigate={onNavigate}/>}
              </>
            ) : (
              <NavLink to={`/docs/${encodeURIComponent(node.doc?.slug || node.path)}`} onClick={onNavigate} className={`tree-file ${activeSlug === node.doc?.slug ? 'active' : ''}`} style={{ paddingLeft: 26 + depth * 10 }}>
                <FileText size={14}/><span>{node.doc?.title || node.name}</span>
              </NavLink>
            )}
          </div>
        )
      })}
    </div>
  )
}

function Docs() {
  const params = useParams()
  const navigate = useNavigate()
  const [expandedFolders, setExpandedFolders] = useState(new Set<string>())
  const [searchCollapsedFolders, setSearchCollapsedFolders] = useState(new Set<string>())
  const [navOpen, setNavOpen] = useState(false)
  const [docSearch, setDocSearch] = useState('')
  const [toc, setToc] = useState<Array<{ id: string; level: number; text: string }>>([])
  const filteredDocEntries = useMemo(() => {
    const query = docSearch.trim().toLowerCase()
    return query ? docEntries.filter((doc) => `${doc.title} ${doc.slug}`.toLowerCase().includes(query)) : docEntries
  }, [docSearch])
  const tree = useMemo(() => buildTree(filteredDocEntries), [filteredDocEntries])
  const searchExpandedFolders = useMemo(() => {
    const folders = new Set<string>()
    if (!docSearch.trim()) return folders
    for (const doc of filteredDocEntries) {
      const parts = doc.slug.split('/')
      let current = ''
      for (const part of parts.slice(0, -1)) {
        current = current ? `${current}/${part}` : part
        folders.add(current)
      }
    }
    return folders
  }, [docSearch, filteredDocEntries])
  const effectiveExpandedFolders = useMemo(() => {
    const effective = new Set(expandedFolders)
    if (docSearch.trim()) {
      searchExpandedFolders.forEach((folder) => effective.add(folder))
      searchCollapsedFolders.forEach((folder) => effective.delete(folder))
    }
    return effective
  }, [expandedFolders, searchExpandedFolders, searchCollapsedFolders, docSearch])
  const toggleExpandedFolder = (folder: string) => {
    if (effectiveExpandedFolders.has(folder)) {
      setExpandedFolders((current) => {
        const next = new Set(current)
        next.delete(folder)
        return next
      })
      if (docSearch.trim()) setSearchCollapsedFolders((current) => new Set(current).add(folder))
    } else {
      setExpandedFolders((current) => new Set(current).add(folder))
      if (docSearch.trim()) setSearchCollapsedFolders((current) => {
        const next = new Set(current)
        next.delete(folder)
        return next
      })
    }
  }
  const requested = params.slug ? decodeURIComponent(params.slug) : null
  const selected = docEntries.find((doc) => doc.slug === requested) || docEntries.find((doc) => doc.slug.toLowerCase().endsWith('/readme'))
    || docEntries.find((doc) => doc.slug === 'README') || docEntries[0]

  useEffect(() => {
    if (!params.slug && selected) navigate(`/docs/${encodeURIComponent(selected.slug)}`, { replace: true })
  }, [params.slug, selected, navigate])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const items = Array.from(document.querySelectorAll('.markdown-reader h2, .markdown-reader h3')).map((heading) => ({
        id: heading.id,
        level: heading.tagName === 'H2' ? 2 : 3,
        text: heading.textContent || '',
      }))
      setToc(items)
    }, 50)
    return () => window.clearTimeout(timer)
  }, [selected?.slug])

  const heading = (tag: 'h2' | 'h3') => ({ children }: { children?: ReactNode }) => {
    const text = String(children)
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    const Tag = tag
    return <Tag id={id}>{children}</Tag>
  }

  return (
    <div className="docs-layout">
      {navOpen && <button className="docs-drawer-backdrop" aria-label="Close documents" onClick={() => setNavOpen(false)} />}
      <aside className={`docs-nav ${navOpen ? 'docs-nav-open' : ''}`}>
        <div className="docs-nav-heading"><strong>Documentation</strong><button className="icon-button" onClick={() => setNavOpen(false)}><PanelLeftClose size={16}/></button></div>
        <div className="docs-nav-search"><Search size={14}/><input value={docSearch} onChange={(event) => { setDocSearch(event.target.value); setSearchCollapsedFolders(new Set()) }} placeholder="Search documents"/><span>{filteredDocEntries.length}</span></div>
        <DocTree nodes={tree} activeSlug={selected?.slug || ''} expanded={effectiveExpandedFolders} toggleExpanded={toggleExpandedFolder} onNavigate={() => setNavOpen(false)}/>
      </aside>
      <div className="docs-mobile-bar">
        <button onClick={() => setNavOpen(true)}><Menu size={17}/> Documents</button>
        <span title={selected?.title}>{selected?.title || 'Documentation'}</span>
      </div>
      <article className="markdown-reader">
        {selected ? (
          <>
            <details className="mobile-toc">
              <summary>On this page <ChevronDown size={16}/></summary>
              <div>
                {toc.map((item) => <a key={item.id} href={`#${item.id}`} className={item.level === 3 ? 'toc-h3' : ''}>{item.text}</a>)}
              </div>
            </details>
            <div className="doc-header">
              <p className="eyebrow">{selected.category}{selected.phase ? ` / ${selected.phase}` : ''}</p>
              <h1>{selected.title}</h1>
              <div className="doc-meta">{selected.status && <StatusBadge status={selected.status}/>}<code>{selected.slug}.md</code></div>
            </div>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => {
                  const text = String(children)
                  return text.trim() === selected.title.trim() ? null : <h1>{children}</h1>
                },
                h2: heading('h2'), h3: heading('h3'),
                pre: ({ children }) => <PreBlock>{children}</PreBlock>,
                code: ({ children }) => <InlineCode>{children}</InlineCode>,
                table: ({ children }) => (
                  <div className="markdown-table-wrap">
                    <table>{children}</table>
                  </div>
                ),
                th: ({ children }) => <th className="markdown-table-header">{children}</th>,
                td: ({ children }) => <td className="markdown-table-cell">{children}</td>,
                a: ({ href, children }) => {
                  if (href?.endsWith('.md')) {
                    const clean = href.replace(/^\.\//, '').replace(/\.md$/, '')
                    const base = selected.slug.includes('/') ? selected.slug.slice(0, selected.slug.lastIndexOf('/') + 1) : ''
                    const target = clean.startsWith('/') ? clean.slice(1) : `${base}${clean}`
                    return <NavLink to={`/docs/${encodeURIComponent(target)}`}>{children}</NavLink>
                  }
                  return <a href={href} target="_blank" rel="noreferrer">{children}</a>
                },
              }}
            >{selected.body}</ReactMarkdown>
          </>
        ) : <div className="empty-state">No documentation available</div>}
      </article>
      <aside className="toc-panel">
        <div className="toc-sticky"><p className="eyebrow">ON THIS PAGE</p>
          {toc.map((item) => <a key={item.id} href={`#${item.id}`} className={item.level === 3 ? 'toc-h3' : ''}>{item.text}</a>)}
        </div>
      </aside>
    </div>
  )
}

export default function App() {
  return <AppShell/>
}
