from PIL import Image, ExifTags
import numpy as np

def analyze_image(path: str) -> dict:
    with Image.open(path) as im:
        im.verify()
    with Image.open(path) as im:
        width, height = im.size
        fmt = im.format or "unknown"
        mode = im.mode
        exif = im.getexif()
        exif_names = []
        for key in exif.keys():
            exif_names.append(ExifTags.TAGS.get(key, str(key)))
        rgb = np.asarray(im.convert("RGB"), dtype=np.float32)
        # Descriptive image statistics, not a trained deepfake signal.
        mean_luma = float((0.2126*rgb[:,:,0] + 0.7152*rgb[:,:,1] + 0.0722*rgb[:,:,2]).mean())
        std_luma = float((0.2126*rgb[:,:,0] + 0.7152*rgb[:,:,1] + 0.0722*rgb[:,:,2]).std())
        return {
            "media_type": "image",
            "properties": {
                "width": width, "height": height, "format": fmt, "color_mode": mode,
                "megapixels": round(width*height/1_000_000, 2),
                "exif_present": bool(exif), "exif_fields": exif_names[:20],
                "mean_luminance": round(mean_luma, 2), "luminance_std": round(std_luma, 2)
            },
            "signals": [
                {"name": "Metadata availability", "detail": "EXIF metadata found." if exif else "No EXIF metadata found; this is common after social-media processing.", "severity": "info"},
                {"name": "Image statistics", "detail": "Basic luminance statistics extracted; these are not proof of manipulation.", "severity": "info"}
            ],
            "method": "heuristic_demo"
        }
