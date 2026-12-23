from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from uuid import uuid4
import json, shutil

from app.core.config import APP_NAME, MAX_UPLOAD_BYTES, ALLOWED_EXTENSIONS, REPORTS_DIR
from app.analyzers.image_analyzer import analyze_image
from app.analyzers.video_analyzer import analyze_video
from app.analyzers.audio_analyzer import analyze_audio
from app.services.report_service import build_report

app = FastAPI(title=APP_NAME, version="1.0.0", description="Multimedia inspection MVP for deepfake research.")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return {"app": APP_NAME, "status": "running", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "ok", "service": APP_NAME}

@app.post("/api/analyze")
async def analyze(file: UploadFile = File(...)):
    filename = Path(file.filename or "upload").name
    suffix = Path(filename).suffix.lower()
    if suffix not in ALLOWED_EXTENSIONS:
        raise HTTPException(415, "Unsupported file extension. Upload an image, video, or audio file.")
    temp_path = REPORTS_DIR / f"upload_{uuid4().hex}{suffix}"
    size = 0
    try:
        with temp_path.open("wb") as out:
            while chunk := await file.read(1024 * 1024):
                size += len(chunk)
                if size > MAX_UPLOAD_BYTES:
                    raise HTTPException(413, f"File is larger than the {MAX_UPLOAD_BYTES // (1024*1024)} MB limit.")
                out.write(chunk)
        if size == 0:
            raise HTTPException(400, "The uploaded file is empty.")
        if suffix in {".jpg", ".jpeg", ".png", ".webp", ".bmp"}:
            analysis = analyze_image(str(temp_path))
        elif suffix in {".mp4", ".mov", ".avi", ".mkv", ".webm"}:
            analysis = analyze_video(str(temp_path))
        else:
            analysis = analyze_audio(str(temp_path))
        report = build_report(filename, analysis)
        (REPORTS_DIR / f"{report['report_id']}.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
        return report
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(422, f"Could not analyze this file: {str(exc)}") from exc
    finally:
        if temp_path.exists():
            temp_path.unlink(missing_ok=True)
        await file.close()

@app.get("/api/reports/{report_id}")
def get_report(report_id: str):
    # UUID validation prevents path traversal.
    import uuid
    try:
        uuid.UUID(report_id)
    except ValueError:
        raise HTTPException(400, "Invalid report ID.")
    path = REPORTS_DIR / f"{report_id}.json"
    if not path.exists():
        raise HTTPException(404, "Report not found.")
    return json.loads(path.read_text(encoding="utf-8"))
