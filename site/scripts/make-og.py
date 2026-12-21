"""Draws site/public/og.png (the share card) from the dark logo. Run: python site/scripts/make-og.py
The tagline is wrapped to the card width, so nothing is cut off."""
import os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
W, H = 1200, 630
TITLE = "Taaruf Universe"
TAGLINE = "Ekosistem digital nirlaba untuk taaruf yang bermartabat, melalui kerangka kerja terbuka dan teknologi yang mengutamakan privasi."

def font(names, size):
    for n in names:
        for d in ("C:/Windows/Fonts/", "/usr/share/fonts/truetype/dejavu/"):
            p = d + n
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default()

bold = font(["seguisb.ttf", "segoeuib.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf"], 76)
reg = font(["segoeui.ttf", "arial.ttf", "DejaVuSans.ttf"], 34)

img = Image.new("RGB", (W, H), (14, 16, 20))
d = ImageDraw.Draw(img)
for y in range(H):  # soft vertical gradient
    t = y / H
    d.line([(0, y), (W, y)], fill=(int(20 + 8 * (1 - t)), int(23 + 8 * (1 - t)), int(29 + 8 * (1 - t))))

logo = Image.open(os.path.join(SITE, "src", "assets", "logo-dark.png")).convert("RGBA")
size = 260
logo = logo.resize((size, size), Image.Resampling.LANCZOS)
img.paste(logo, (90, (H - size) // 2), logo)

x0 = 90 + size + 60
max_w = W - x0 - 70

def wrap(text, f, width):
    lines, cur = [], ""
    for w in text.split():
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines

lines = wrap(TAGLINE, reg, max_w)
block = 76 + 24 + len(lines) * 46
y = (H - block) // 2
d.text((x0, y), TITLE, font=bold, fill=(245, 246, 248))
y += 76 + 24
for ln in lines:
    d.text((x0, y), ln, font=reg, fill=(170, 176, 186))
    y += 46

out = os.path.join(SITE, "public", "og.png")
img.save(out, optimize=True)
print(out, img.size, len(lines), "tagline lines")
