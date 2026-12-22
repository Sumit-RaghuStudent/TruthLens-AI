import { useEffect, useState } from 'react'
import { Shield, Activity, ScanFace, LockKeyhole, Github, Radio, CircleHelp } from 'lucide-react'
import UploadPanel from './components/UploadPanel'
import ResultPanel from './components/ResultPanel'
import { analyzeMedia, checkHealth } from './services/api'

export default function App() {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [backend, setBackend] = useState('checking')
  useEffect(() => { checkHealth().then(()=>setBackend('online')).catch(()=>setBackend('offline')) }, [])
  async function handleAnalyze(file) {
    setLoading(true); setError(''); setReport(null)
    try { setReport(await analyzeMedia(file)) }
    catch (e) { setError(e.message || 'Something went wrong') }
    finally { setLoading(false) }
  }
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#"><div className="brand-mark"><Shield size={21}/></div><span>TRUTH<span className="brand-light">LENS</span><small>MEDIA INTELLIGENCE</small></span></a><nav><a href="#workspace">Workspace</a><a href="#how-it-works">How it works</a></nav><div className="top-actions"><span className={`status-pill ${backend}`}><i/>{backend==='online'?'SYSTEM ONLINE':backend==='offline'?'API OFFLINE':'CONNECTING'}</span><div className="avatar">TL</div></div></header>
    <main>
      <section className="hero"><div className="hero-copy"><div className="hero-tag"><span className="pulse"/> DIGITAL TRUST, REIMAGINED</div><h1>See beyond the <em>surface.</em><br/>Verify what’s real.</h1><p>One workspace to inspect digital media, surface forensic signals, and support more informed authenticity decisions.</p><div className="hero-points"><span><LockKeyhole size={15}/> Privacy-minded processing</span><span><Activity size={15}/> Multi-format inspection</span></div></div><div className="hero-visual"><div className="scan-ring ring-one"/><div className="scan-ring ring-two"/><div className="scan-core"><ScanFace size={68} strokeWidth={1.1}/><span>TRUTHLENS</span></div><div className="float-chip chip-a"><Radio size={15}/> SIGNAL ANALYSIS</div><div className="float-chip chip-b"><Shield size={15}/> TRUST LAYER</div><div className="visual-grid"/></div></section>
      <section className="workspace" id="workspace"><div className="section-heading"><div><span className="eyebrow">THE WORKSPACE</span><h2>Authenticity intelligence</h2></div><span className="workspace-label"><span/> SECURE ANALYSIS ENVIRONMENT</span></div><div className="workspace-grid"><UploadPanel onAnalyze={handleAnalyze} loading={loading}/><ResultPanel report={report}/></div>{error && <div className="error-banner"><CircleHelp size={18}/><span>{error}</span></div>}</section>
      <section className="how-section" id="how-it-works"><span className="eyebrow">A CLEARER WAY TO INSPECT</span><h2>From media to meaningful signals.</h2><div className="how-grid"><article><span>01</span><h3>Submit media</h3><p>Upload a supported image, video, or audio file to begin a local inspection.</p></article><article><span>02</span><h3>Extract signals</h3><p>Read technical properties and lightweight indicators from the uploaded file.</p></article><article><span>03</span><h3>Review evidence</h3><p>Review the observed signals and export a structured report with limitations.</p></article></div></section>
    </main>
    <footer><div className="footer-brand"><Shield size={17}/> TRUTHLENS AI</div><span>Built for digital trust research · Hackathon MVP</span><span className="footer-note">A prototype, not forensic proof.</span></footer>
  </div>
}
