"""Build public web derivatives for realization photos.

Originals stay outside the repository (owner's Drive / local disk). This script records
which original each public file comes from and how it was cropped, so the derivatives can be
regenerated. Output files carry no EXIF/GPS/XMP metadata.

Usage: python3 scripts/build-web-media.py <path-to-"Top meble"-folder>
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

OUT = Path(__file__).resolve().parent.parent / 'apps' / 'web' / 'public' / 'media' / 'realizacje'
WIDTHS = (480, 960)
HERO_WIDTHS = (1280, 1920)
QUALITY = {'card': 74, 'hero': 56}

# source path relative to the "Top meble" folder; crop = (left, top, right, bottom) in
# orientation-corrected pixels, applied before resizing; None = full frame.
SOURCES = [
    ('am-r001', '01_AM-R001_Komoda_Drewno_Stal/20260914_140607.jpg', None, WIDTHS),
    ('am-r002', '02_AM-R002_Stolik_Kawowy_Rustic/IMG-20260914-WA0098.jpg', None, WIDTHS),
    ('am-r003', '03_AM-R003_Szafka_RTV_Rustic/IMG-20260914-WA0110.jpg', None, WIDTHS),
    # Cropped to the desk front: removes a person behind the monitor and at the right edge.
    ('am-r004', '04_AM-R004_Lada_Recepcja_Tree/20260920_110256.jpg', (457, 829, 3400, 3000), WIDTHS),
    ('am-r005', '05_AM-R005_Biurko_Narozne/20260920_124224.jpg', None, WIDTHS),
    ('am-r006', '06_AM-R006_Witryna_Stol_Outdoor/IMG-20260922-WA0124.jpeg', None, WIDTHS),
    ('am-r007', '07_AM-R007_Stol_Stare_Drewno/20260923_081357.jpg', None, WIDTHS),
    # Hero: 16:10 crop trims foreground gravel (mostly noise, expensive to encode).
    ('hero-am-r007', '07_AM-R007_Stol_Stare_Drewno/20260923_081357.jpg', (0, 200, 4000, 2700), HERO_WIDTHS),
]


def build(source_root: Path) -> list[dict]:
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = []
    for slug, rel, crop, widths in SOURCES:
        image = ImageOps.exif_transpose(Image.open(source_root / rel)).convert('RGB')
        if crop:
            image = image.crop(crop)
        for width in widths:
            resized = image.copy()
            resized.thumbnail((width, width * 4))
            target = OUT / f'{slug}-{width}.webp'
            # No exif/icc arguments: Pillow writes a metadata-free WebP.
            quality = QUALITY['hero' if slug.startswith('hero-') else 'card']
            resized.save(target, 'WEBP', quality=quality, method=6)
            manifest.append({'file': target.name, 'source': rel, 'crop': crop,
                             'width': resized.width, 'height': resized.height,
                             'bytes': target.stat().st_size})
    return manifest


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    print(json.dumps(build(Path(sys.argv[1])), indent=2))
