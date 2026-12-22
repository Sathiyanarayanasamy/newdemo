import { useMemo, useState } from 'react'
import { Activity, Banknote, Building2, CheckCircle2, ChevronRight, Database, FileJson, Landmark, Mail, Phone, Search, ShieldCheck, Users } from 'lucide-react'

const taxpayers = [
  { name: 'Yuvaraj', business: 'Yuvaraj Agro Traders', pan: 'ZZZPY0001A', gstin: '33ZZZPY0001A1ZW', udyam: 'UDYAM-TN-00-0000001', bank: '90000000001', ifsc: 'DEMO0000001', mobile: '+91 90000 00001', email: 'yuvaraj.demo@example.com' },
  { name: 'Mohanapriya', business: 'Mohanapriya Textiles', pan: 'ZZZPM0002A', gstin: '34ZZZPM0002A1Z5', udyam: 'UDYAM-PY-00-0000002', bank: '90000000002', ifsc: 'DEMO0000001', mobile: '+91 90000 00002', email: 'mohanapriya.demo@example.com' },
  { name: 'Sowmiya', business: 'Sowmiya Foods', pan: 'ZZZPS0003A', gstin: '33ZZZPS0003A1Z0', udyam: 'UDYAM-TN-00-0000003', bank: '90000000003', ifsc: 'DEMO0000001', mobile: '+91 90000 00003', email: 'sowmiya.demo@example.com' },
  { name: 'Sathiya', business: 'Sathiya Electricals', pan: 'ZZZPS0004A', gstin: '29ZZZPS0004A1ZO', udyam: 'UDYAM-KA-00-0000004', bank: '90000000004', ifsc: 'DEMO0000001', mobile: '+91 90000 00004', email: 'sathiya.demo@example.com' },
  { name: 'Nithya', business: 'Nithya Stationers', pan: 'ZZZPN0005A', gstin: '32ZZZPN0005A1Z5', udyam: 'UDYAM-KL-00-0000005', bank: '90000000005', ifsc: 'DEMO0000001', mobile: '+91 90000 00005', email: 'nithya.demo@example.com' }
]

function Stat({ icon: Icon, value, label, tone }) {
  return <div className="stat"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div><strong>{value}</strong><span>{label}</span></div></div>
}
function Field({ label, value }) {
  return <div className="field"><span>{label}</span><strong>{value}</strong></div>
}
export default function App() {
  const [query, setQuery] = useState('')
  const [selectedPan, setSelectedPan] = useState(taxpayers[0].pan)
  const selected = taxpayers.find(t => t.pan === selectedPan) || taxpayers[0]
  const filtered = useMemo(() => taxpayers.filter(t => `${t.name} ${t.business} ${t.pan}`.toLowerCase().includes(query.toLowerCase())), [query])
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Landmark size={22}/></div><div><b>ITR Agent</b><small>INTEGRATION SANDBOX</small></div></div>
      <div className="nav-label">WORKSPACE</div>
      <div className="nav-item active"><Activity size={17}/> Dashboard</div>
      <div className="nav-item"><Users size={17}/> Taxpayer directory</div>
      <div className="nav-item"><Database size={17}/> API endpoints</div>
      <div className="sidebar-bottom"><div className="status-dot"></div><div><b>Demo environment</b><small>Static sample data</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> Dashboard</div><div className="top-right"><span className="live"><i/> DEMO MODE</span><div className="avatar">IT</div></div></header>
      <section className="content">
        <div className="page-heading"><div><p className="eyebrow">TAX COMPLIANCE WORKSPACE</p><h1>Dashboard</h1><p className="subheading">Manage and inspect simulated taxpayer records for agent testing.</p></div><div className="version">VERSION 1.0.0</div></div>
        <div className="stats">
          <Stat icon={Users} value="05" label="Taxpayer profiles" tone="blue"/>
          <Stat icon={ShieldCheck} value="Enabled" label="API key auth (backend)" tone="green"/>
          <Stat icon={Database} value="02" label="GET API endpoints" tone="purple"/>
          <Stat icon={FileJson} value="JSON" label="Response format" tone="orange"/>
        </div>
        <div className="layout">
          <section className="panel directory">
            <div className="panel-heading"><div><h2>Taxpayer directory</h2><p>Select a record to inspect its profile.</p></div><span className="count">{filtered.length} records</span></div>
            <label className="search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, business or PAN..."/></label>
            <div className="people">{filtered.map(t => <button key={t.pan} onClick={() => setSelectedPan(t.pan)} className={`person ${selectedPan === t.pan ? 'chosen' : ''}`}><div className="person-avatar">{t.name[0]}</div><div className="person-info"><b>{t.name}</b><span>{t.business}</span><small>{t.pan}</small></div><ChevronRight size={17}/></button>)}{filtered.length === 0 && <div className="empty">No matching taxpayer found.</div>}</div>
          </section>
          <section className="panel profile">
            <div className="panel-heading"><div><h2>Taxpayer profile</h2><p>Selected record details</p></div><span className="mock-tag"><i/> MOCK RECORD</span></div>
            <div className="profile-head"><div className="large-avatar">{selected.name[0]}</div><div><h3>{selected.name}</h3><p><Building2 size={14}/>{selected.business}</p></div></div>
            <div className="section-title">IDENTITY & REGISTRATION</div>
            <div className="fields"><Field label="PAN" value={selected.pan}/><Field label="GSTIN" value={selected.gstin}/><Field label="Udyam number" value={selected.udyam}/></div>
            <div className="section-title">BANKING INFORMATION</div>
            <div className="fields two"><Field label="Bank account" value={selected.bank}/><Field label="IFSC" value={selected.ifsc}/></div>
            <div className="section-title">CONTACT INFORMATION</div>
            <div className="contact"><span><Phone size={15}/>{selected.mobile}</span><span><Mail size={15}/>{selected.email}</span></div>
          </section>
        </div>
        <section className="api-panel">
          <div className="api-title"><div><h2>API endpoints</h2><p>Available routes in the FastAPI sandbox.</p></div><span className="secure"><ShieldCheck size={15}/> API KEY REQUIRED</span></div>
          <div className="endpoint"><span className="method">GET</span><code>/api/v1/taxpayers</code><span className="endpoint-desc">Fetch all simulated taxpayer profiles</span></div>
          <div className="endpoint"><span className="method">GET</span><code>/api/v1/taxpayers/{'{pan}'}</code><span className="endpoint-desc">Fetch one profile by PAN</span></div>
        </section>
        <footer>Mock ITR Agent Integration Sandbox <span>·</span> Sample data only <span>·</span> Not connected to a live API</footer>
      </section>
    </main>
  </div>
}
