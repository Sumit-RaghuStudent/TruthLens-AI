import { ShieldAlert, ShieldCheck, AlertTriangle, Download, FileSearch, Info } from 'lucide-react'
export default function ResultPanel({ report }) {
  if (!report) return <section className="panel result-empty"><div className="empty-art"><FileSearch size={34}/></div><h3>Your analysis will appear here</h3><p>Upload a media file to view its technical properties, observed signals, and report.</p><div className="empty-steps"><span>01 <b>Upload</b></span><i/><span>02 <b>Inspect</b></span><i/><span>03 <b>Review</b></span></div></section>
  const download = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], {type:'application/json'})
    const url = URL.createObjectURL(blob); const a = document.createElement('a')
    a.href = url; a.download = `truthlens-report-${report.report_id}.json`; a.click(); URL.revokeObjectURL(url)
  }
  return <section className="panel results-panel">
    <div className="result-top"><div><span className="eyebrow">ANALYSIS REPORT</span><h2>Inspection complete</h2><p className="muted truncate">{report.filename}</p></div><button className="download-btn" onClick={download}><Download size={16}/> Export JSON</button></div>
    <div className="verdict"><div className="verdict-icon"><AlertTriangle size={23}/></div><div><span className="eyebrow">CURRENT ASSESSMENT</span><h3>{report.verdict}</h3><p>{report.summary}</p></div></div>
    <div className="metrics-grid"><div className="metric"><span>Risk score</span><strong>Not available</strong><small>Classifier not connected</small></div><div className="metric"><span>Media type</span><strong>{report.media_type}</strong><small>File inspection</small></div><div className="metric"><span>Analysis mode</span><strong>Demo</strong><small>{report.method}</small></div></div>
    <h3 className="section-title">Technical properties</h3>
    <div className="properties">{Object.entries(report.properties || {}).map(([k,v])=><div className="property" key={k}><span>{k.replaceAll('_',' ')}</span><b>{Array.isArray(v) ? (v.length ? v.join(', ') : 'None') : String(v)}</b></div>)}</div>
    <h3 className="section-title">Observed signals</h3>
    <div className="signals">{(report.signals || []).map((s,i)=><div className="signal" key={i}><span className={`signal-dot ${s.severity}`}/><div><b>{s.name}</b><p>{s.detail}</p></div></div>)}</div>
    <div className="disclaimer"><Info size={17}/><span><b>Research prototype:</b> This is a technical-inspection demo, not a validated deepfake classifier. Do not treat the result as proof of authenticity.</span></div>
    <details className="limitations"><summary>Limitations and responsible use</summary><ul>{report.limitations?.map(x=><li key={x}>{x}</li>)}</ul></details>
  </section>
}
