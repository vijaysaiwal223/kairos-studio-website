"""Generate aligned architectural outline assets for the service offering photos.

Run with a Python environment containing opencv-python-headless:
  python scripts/generate-service-outlines.py

Adjust EDGE_SENSITIVITY (higher reveals more detail) and OUTLINE_BRIGHTNESS.
"""

from pathlib import Path

import cv2
import numpy as np


ROOT = Path(__file__).resolve().parents[1] / "public/home/expertise"
PHOTOS = (
    "interior-design.png",
    "commercial-spaces.jpg",
    "residential-architecture.jpg",
)

EDGE_SENSITIVITY = 1.0
OUTLINE_BRIGHTNESS = 101  # #656565
MIN_COMPONENT_PIXELS = 18


def make_outline(path: Path) -> None:
    photo = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if photo is None:
        raise ValueError(f"Unable to read {path}")

    # Bilateral smoothing keeps long building lines while suppressing surface grain.
    softened = cv2.bilateralFilter(photo, 9, 70, 70)
    grey = cv2.cvtColor(softened, cv2.COLOR_BGR2GRAY)
    grey = cv2.GaussianBlur(grey, (5, 5), 0)
    low = round(65 / EDGE_SENSITIVITY)
    high = round(150 / EDGE_SENSITIVITY)
    edges = cv2.Canny(grey, low, high, L2gradient=True)

    # Remove isolated texture while keeping connected architectural lines.
    _, labels, stats, _ = cv2.connectedComponentsWithStats(edges, 8)
    keep = np.zeros_like(edges)
    for label in range(1, len(stats)):
        if stats[label, cv2.CC_STAT_AREA] >= MIN_COMPONENT_PIXELS:
            keep[labels == label] = OUTLINE_BRIGHTNESS

    output = np.zeros((*grey.shape, 3), dtype=np.uint8)
    output[:, :, :] = keep[:, :, None]
    destination = path.with_name(f"{path.stem}-outline.png")
    if not cv2.imwrite(str(destination), output):
        raise ValueError(f"Unable to write {destination}")
    print(destination)


for photo_name in PHOTOS:
    make_outline(ROOT / photo_name)
