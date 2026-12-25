# contact sheet of stills: python scripts/sheet.py <dir> <out.jpg> [cols]
import sys, glob, os
from PIL import Image, ImageDraw
fs = sorted(glob.glob(os.path.join(sys.argv[1], "*.jpg"))); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 5
w, h = 432, 768; rows = (len(fs) + cols - 1) // cols
S = Image.new("RGB", (cols * w, rows * h), (30, 30, 30)); d = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    im = Image.open(f).resize((w, h)); x, y = (i % cols) * w, (i // cols) * h; S.paste(im, (x, y)); d.text((x + 6, y + 4), os.path.basename(f)[2:6], fill=(255, 230, 0))
S.save(sys.argv[2], quality=86)
