from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
import os

APP_NAME = "TruthLens AI"
MAX_UPLOAD_MB = int(os.getenv("MAX_UPLOAD_MB", "100"))
MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024
REPORTS_DIR = Path(os.getenv("REPORTS_DIR", "reports"))
REPORTS_DIR.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp", ".bmp",
    ".mp4", ".mov", ".avi", ".mkv", ".webm",
    ".wav", ".mp3", ".flac", ".ogg", ".m4a"
}

