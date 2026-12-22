// import { useRef, useState } from 'react'
// import { UploadCloud, Image, Video, AudioLines, FileCheck2, X } from 'lucide-react'

// const accept = '.jpg,.jpeg,.png,.webp,.bmp,.mp4,.mov,.avi,.mkv,.webm,.wav,.mp3,.flac,.ogg,.m4a'
// export default function UploadPanel({ onAnalyze, loading }) {
//   const inputRef = useRef(null)
//   const [file, setFile] = useState(null)
//   const [dragging, setDragging] = useState(false)
//   const choose = f => { if (f) setFile(f) }
//   const submit = () => file && onAnalyze(file)
//   const kind = file ? (file.type.startsWith('image/') ? 'Image' : file.type.startsWith('video/') ? 'Video' : 'Audio') : ''
//   return <section className="panel upload-panel">
//     <div className="panel-heading"><div><span className="eyebrow">MEDIA INSPECTION</span><h2>Verify a piece of media</h2><p>Upload an image, video, or audio recording for technical inspection.</p></div><div className="panel-icon"><UploadCloud size={22}/></div></div>
//     <div className={`dropzone ${dragging ? 'dragging' : ''}`} onDragOver={e=>{e.preventDefault();setDragging(true)}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files?.[0])}}>
//       <input ref={inputRef} type="file" accept={accept} hidden onChange={e=>choose(e.target.files?.[0])}/>
//       {file ? <><div className="file-icon"><FileCheck2 size={28}/></div><strong className="file-name">{file.name}</strong><span className="muted">{(file.size/1024/1024).toFixed(2)} MB · {kind}</span><button className="remove-file" onClick={()=>setFile(null)} aria-label="Remove file"><X size={16}/></button></> : <><div className="upload-orb"><UploadCloud size={30}/></div><strong>Drop your media here</strong><span className="muted">or browse files from your device</span><button className="browse-btn" onClick={()=>inputRef.current?.click()}>Choose file</button></>}
//     </div>
//     <div className="file-types"><span><Image size={15}/> Images</span><span><Video size={15}/> Videos</span><span><AudioLines size={15}/> Audio</span><span className="size-limit">Max 100 MB</span></div>
//     <button className="primary-btn" disabled={!file || loading} onClick={submit}>{loading ? <><span className="spinner"/> Inspecting media…</> : 'Start authenticity analysis'}</button>
//     <p className="privacy-note">Your uploaded file is processed temporarily and deleted after analysis. The JSON report is stored locally by the backend.</p>
//   </section>
// }

import { useRef, useState } from 'react'
import {
  UploadCloud, Image as ImageIcon, Video,
  AudioLines, FileCheck2, X, ScanSearch
} from 'lucide-react'

const sections = [
  {
    key: 'image',
    title: 'Image Analysis',
    description: 'Upload an image for technical inspection.',
    accept: '.jpg,.jpeg,.png,.webp,.bmp,.tiff,.tif',
    mime: 'image/',
    icon: ImageIcon,
    formats: 'JPG, PNG, WEBP, BMP, TIFF'
  },
  {
    key: 'video',
    title: 'Video Analysis',
    description: 'Inspect videos and their sampled frames.',
    accept: '.mp4,.mov,.avi,.mkv,.webm',
    mime: 'video/',
    icon: Video,
    formats: 'MP4, MOV, AVI, MKV, WEBM'
  },
  {
    key: 'audio',
    title: 'Audio Analysis',
    description: 'Upload audio for signal inspection.',
    accept: '.wav,.mp3,.flac,.ogg,.m4a',
    mime: 'audio/',
    icon: AudioLines,
    formats: 'WAV, MP3, FLAC, OGG, M4A'
  }
]

function UploadCard({ section, loading, onAnalyze }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const Icon = section.icon

  function selectFile(candidate) {
    if (!candidate) return

    const valid = candidate.type.startsWith(section.mime) ||
      section.accept.split(',').some(ext =>
        candidate.name.toLowerCase().endsWith(ext)
      )

    if (valid) setFile(candidate)
  }

  return (
    <article className={`media-upload-card ${dragging ? 'dragging' : ''}`}>
      <div className="media-card-heading">
        <div className="media-card-icon"><Icon size={22} /></div>
        <div>
          <span className="eyebrow">{section.key.toUpperCase()} INSPECTION</span>
          <h3>{section.title}</h3>
        </div>
      </div>

      <p className="media-card-description">{section.description}</p>

      <div
        className="media-dropzone"
        onDragOver={e => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={e => {
          e.preventDefault()
          setDragging(false)
          selectFile(e.dataTransfer.files?.[0])
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={section.accept}
          hidden
          onChange={e => {
            selectFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />

        {file ? (
          <>
            <FileCheck2 size={27} />
            <strong className="media-file-name">{file.name}</strong>
            <span className="muted">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </span>
            <button
              className="media-remove-file"
              onClick={() => setFile(null)}
            >
              <X size={15} />
            </button>
          </>
        ) : (
          <>
            <div className="media-upload-orb">
              <UploadCloud size={25} />
            </div>
            <strong>Drop {section.key} file here</strong>
            <span className="muted">or select from your device</span>
            <button
              className="media-browse-btn"
              onClick={() => inputRef.current?.click()}
            >
              Browse {section.key}
            </button>
          </>
        )}
      </div>

      <div className="media-card-footer">
        <span>{section.formats}</span>
        <span>Max 100 MB</span>
      </div>

      <button
        className="primary-btn"
        disabled={!file || loading}
        onClick={() => file && onAnalyze(file)}
      >
        {loading ? (
          'Inspecting media...'
        ) : (
          <>
            <ScanSearch size={15} />
            Analyze {section.key}
          </>
        )}
      </button>
    </article>
  )
}

export default function UploadPanel({ onAnalyze, loading }) {
  return (
    <section className="panel upload-panel media-upload-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">MEDIA INSPECTION</span>
          <h2>Choose what you want to inspect</h2>
          <p>Select a separate section for each media type.</p>
        </div>
        <div className="panel-icon">
          <UploadCloud size={22} />
        </div>
      </div>

      <div className="media-upload-grid">
        {sections.map(section => (
          <UploadCard
            key={section.key}
            section={section}
            loading={loading}
            onAnalyze={onAnalyze}
          />
        ))}
      </div>

      <p className="privacy-note">
        Your uploaded file is processed temporarily.
        The JSON report is stored locally by the backend.
      </p>
    </section>
  )
}
