import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
IMAGE_DIRECTORY = ROOT / "assets" / "images" / "outfits"
MANIFEST_PATH = IMAGE_DIRECTORY / "locket-images.js"
IMAGE_EXTENSIONS = {".avif", ".bmp", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"}

image_files = sorted(
    (
        path.name
        for path in IMAGE_DIRECTORY.iterdir()
        if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS
    ),
    key=str.casefold,
)

if not image_files:
    raise SystemExit(f"No supported images found in {IMAGE_DIRECTORY}")

manifest = f"window.LOCKET_IMAGE_FILES = {json.dumps(image_files)};\n"
MANIFEST_PATH.write_text(manifest, encoding="utf-8")
print(f"Generated locket image list with {len(image_files)} images.")
