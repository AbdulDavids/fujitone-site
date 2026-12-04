"""Put the app screenshots in Apple's iPhone 18 Pro Max frame.

Usage: python3 scripts/frame.py "<path to iPhone 18 Pro Max - Black - Portrait.png>"

The frame comes from Apple's Design Resources (developer.apple.com/design/resources,
"Bezel-iPhone-18.dmg") and is not checked in. Each screenshot in public/screens is scaled to
the frame's screen opening (1320 x 2868, the simulator's native size), clipped to the opening's
shape, and the frame is drawn on top. Output goes to public/framed as WebP.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parent.parent
bezel = Image.open(sys.argv[1]).convert("RGBA")

# The opening is the transparent region that contains the centre of the frame.
alpha = bezel.getchannel("A").point(lambda v: 255 if v < 128 else 0)
ImageDraw.floodfill(alpha, (bezel.width // 2, bezel.height // 2), 128)
opening = alpha.point(lambda v: 255 if v == 128 else 0)
left, top, right, bottom = opening.getbbox()

out = root / "public" / "framed"
out.mkdir(exist_ok=True)
for shot in sorted((root / "public" / "screens").glob("*.png")):
    screen = Image.open(shot).convert("RGBA").resize((right - left, bottom - top), Image.LANCZOS)
    layer = Image.new("RGBA", bezel.size, (0, 0, 0, 0))
    layer.paste(screen, (left, top))
    framed = Image.new("RGBA", bezel.size, (0, 0, 0, 0))
    framed.paste(layer, (0, 0), opening)
    framed.alpha_composite(bezel)
    framed = framed.resize((bezel.width * 2 // 3, bezel.height * 2 // 3), Image.LANCZOS)
    framed.save(out / f"{shot.stem}.webp", quality=90, method=6)
    print(out / f"{shot.stem}.webp")
