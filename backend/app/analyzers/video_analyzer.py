import cv2
import numpy as np

def analyze_video(path: str) -> dict:
    cap = cv2.VideoCapture(path)
    if not cap.isOpened():
        raise ValueError("The video could not be opened. Try MP4 (H.264) or another supported format.")
    fps = float(cap.get(cv2.CAP_PROP_FPS) or 0)
    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) or 0)
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) or 0)
    duration = frame_count / fps if fps > 0 else 0
    sample_count = 0
    means = []
    # Sample up to 12 frames evenly. This is a lightweight demo, not temporal model inference.
    if frame_count > 0:
        indices = np.linspace(0, max(frame_count-1, 0), min(12, frame_count), dtype=int)
        for idx in indices:
            cap.set(cv2.CAP_PROP_POS_FRAMES, int(idx))
            ok, frame = cap.read()
            if ok:
                means.append(float(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY).mean()))
                sample_count += 1
    cap.release()
    if sample_count == 0:
        raise ValueError("No readable video frames were found.")
    return {
        "media_type": "video",
        "properties": {
            "width": width, "height": height, "fps": round(fps, 2),
            "frame_count": frame_count, "duration_seconds": round(duration, 2),
            "sampled_frames": sample_count,
            "sampled_luminance_range": round(max(means)-min(means), 2) if means else 0
        },
        "signals": [
            {"name": "Frame sampling", "detail": f"Read {sample_count} frames across the clip.", "severity": "info"},
            {"name": "Temporal analysis", "detail": "No trained frame-consistency or face-manipulation model is enabled in this demo.", "severity": "warning"}
        ],
        "method": "heuristic_demo"
    }
