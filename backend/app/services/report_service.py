from datetime import datetime, timezone
from uuid import uuid4

def build_report(filename: str, analysis: dict) -> dict:
    # Deliberately neutral until a validated classifier is connected.
    return {
        "report_id": str(uuid4()),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "filename": filename,
        "media_type": analysis["media_type"],
        "risk_score": None,
        "verdict": "INCONCLUSIVE — MODEL NOT CONNECTED",
        "confidence": None,
        "method": analysis["method"],
        "summary": "The file was inspected for basic technical properties. No validated deepfake classifier was run, so this report cannot determine whether the media is authentic or manipulated.",
        "properties": analysis["properties"],
        "signals": analysis["signals"],
        "limitations": [
            "This MVP does not contain a trained deepfake detection model.",
            "Metadata absence or unusual technical statistics do not prove manipulation.",
            "Do not use this result as the sole basis for legal, financial, identity, or safety decisions."
        ]
    }
