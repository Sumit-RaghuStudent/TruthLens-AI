import { useRef, useState } from 'react'
import { UploadCloud, Image, Video, AudioLines, FileCheck2, X } from 'lucide-react'

const accept = '.jpg,.jpeg,.png,.webp,.bmp,.mp4,.mov,.avi,.mkv,.webm,.wav,.mp3,.flac,.ogg,.m4a'
export default function UploadPanel({ onAnalyze, loading }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const choose = f => { if (f) setFile(f) }
  const submit = () => file && onAnalyze(file)
  const kind = file ? (file.type.startsWith('image/') ? 'Image' : file.type.startsWith('video/') ? 'Video' : 'Audio') : ''
  return <section className="panel upload-panel">
    <div className="panel-heading"><div><span className="eyebrow">MEDIA INSPECTION</span><h2>Verify a piece of media</h2><p>Upload an image, video, or audio recording for technical inspection.</p></div><div className="panel-icon"><UploadCloud size={22}/></div></div>
    <div className={`dropzone ${dragging ? 'dragging' : ''}`} onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files?.[0])}}>
      <input ref={inputRef} type="file" accept={accept} hidden onChange={e=>choose(e.target.files?.[0])}/>
      {file ? <><div className="file-icon"><FileCheck2 size={28}/></div><strong className="file-name">{file.name}</strong><span className="muted">{(file.size/1024/1024).toFixed(2)} MB · {kind}</span><button className="remove-file" onClick={()=>setFile(null)} aria-label="Remove file"><X size={16}/></button></> : <><div className="upload-orb"><UploadCloud size={30}/></div><strong>Drop your media here</strong><span className="muted">or browse files from your device</span><button className="browse-btn" onClick={()=>inputRef.current?.click()}>Choose file</button></>}
    </div>
    <div className="file-types"><span><Image size={15}/> Images</span><span><Video size={15}/> Videos</span><span><AudioLines size={15}/> Audio</span><span className="size-limit">Max 100 MB</span></div>
    <button className="primary-btn" disabled={!file || loading} onClick={submit}>{loading ? <><span className="spinner"/> Inspecting media…</> : 'Start authenticity analysis'}</button>
    <p className="privacy-note">Your uploaded file is processed temporarily and deleted after analysis. The JSON report is stored locally by the backend.</p>
  </section>
}
