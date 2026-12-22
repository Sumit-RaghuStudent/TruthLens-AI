import soundfile as sf
import numpy as np

def analyze_audio(path: str) -> dict:
    data, sample_rate = sf.read(path, always_2d=True, dtype="float32")
    if data.size == 0:
        raise ValueError("The audio file is empty.")
    mono = data.mean(axis=1)
    duration = len(mono) / sample_rate
    peak = float(np.max(np.abs(mono)))
    rms = float(np.sqrt(np.mean(mono**2)))
    zcr = float(np.mean(np.abs(np.diff(np.signbit(mono)))))
    # Spectral centroid gives a simple descriptive signal. It is not a voice-cloning detector.
    spectrum = np.abs(np.fft.rfft(mono[:min(len(mono), sample_rate*10)]))
    freqs = np.fft.rfftfreq(min(len(mono), sample_rate*10), d=1/sample_rate)
    centroid = float((freqs*spectrum).sum() / spectrum.sum()) if spectrum.sum() else 0.0
    return {
        "media_type": "audio",
        "properties": {
            "duration_seconds": round(duration, 2), "sample_rate_hz": int(sample_rate),
            "channels": int(data.shape[1]), "peak_amplitude": round(peak, 4),
            "rms_amplitude": round(rms, 4), "zero_crossing_rate": round(zcr, 4),
            "spectral_centroid_hz": round(centroid, 2)
        },
        "signals": [
            {"name": "Clipping check", "detail": "Possible clipping detected." if peak >= 0.999 else "No strong clipping detected.", "severity": "warning" if peak >= 0.999 else "info"},
            {"name": "Voice authenticity model", "detail": "No trained synthetic-speech classifier is enabled in this demo.", "severity": "warning"}
        ],
        "method": "heuristic_demo"
    }
