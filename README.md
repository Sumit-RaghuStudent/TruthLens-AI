# TruthLens AI — Deepfake Detection & Authenticity Verification

A full-stack hackathon MVP with a React frontend and FastAPI backend.

## What works
- Upload an image, video, or audio file.
- Backend validates the file type and extracts basic forensic signals.
- Returns a transparent **demo risk estimate**, signals, limitations, and a JSON report.
- Image: dimensions, format, metadata presence, recompression/format clues.
- Video: duration, frame count, sampled-frame visual statistics (OpenCV).
- Audio: duration, sample rate, clipping, zero-crossing and spectral statistics.
- Download the analysis report as JSON.

## Important accuracy note
This starter project is a working analysis pipeline, **not a validated deepfake detector**. Its current scoring is heuristic and must not be presented as proof that media is real or fake. For a production / competition-grade system, integrate validated image, video and audio classifiers and evaluate them on representative datasets. The backend marks the method as `heuristic_demo` so this limitation is visible.

## Requirements
- Python 3.10+
- Node.js 18+
- npm

## Run backend (Windows PowerShell)
```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```
If PowerShell blocks activation, run:
```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Run frontend (new terminal)
```powershell
cd frontend
npm install
npm run dev
```
Open the URL Vite prints, normally `http://localhost:5173`.

## API
- `GET /health`
- `POST /api/analyze` — multipart form field `file`
- `GET /api/reports/{report_id}` — retrieve a report as JSON

Interactive API docs: `http://127.0.0.1:8000/docs`

## Project structure
```text
truthlens-ai/
├── backend/
│   ├── app/
│   │   ├── analyzers/
│   │   │   ├── audio_analyzer.py
│   │   │   ├── image_analyzer.py
│   │   │   └── video_analyzer.py
│   │   ├── core/config.py
│   │   ├── services/report_service.py
│   │   └── main.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── services/api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    └── package.json
```

## Next steps for a real detector
1. Add model adapters in `backend/app/analyzers/` for independently validated image, video and audio models.
2. Calibrate scores on a held-out dataset; report ROC-AUC, precision, recall and false-positive rates.
3. Add video temporal consistency and audio-visual lip-sync checks.
4. Add model version, confidence calibration, provenance/C2PA verification and explainability.
5. Deploy inference with quantization / ONNX Runtime for edge devices.
