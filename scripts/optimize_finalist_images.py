#!/usr/bin/env python3
"""Build responsive WebP derivatives for the four approved finalist pages.

Original JPEGs and GitHub attachment URLs remain untouched. Only F1-F4 references
are rewritten to local WebP derivatives. The script runs in the Pages workflow.
"""
from pathlib import Path
from urllib.request import Request, urlopen
from PIL import Image, ImageOps
from io import BytesIO
import re, hashlib, json

ROOT = Path("public")
OUT = ROOT / "assets" / "finalists"
OUT.mkdir(parents=True, exist_ok=True)

REMOTE = {
    "f3-hero": "https://github.com/user-attachments/assets/2cd29255-9b0c-4c3f-ba38-f259b26c1f50",
    "f3-group": "https://github.com/user-attachments/assets/4cae22e5-c670-4d61-9e57-13c1369d80d4",
    "f3-card": "https://github.com/user-attachments/assets/a23ed6e0-a2fb-42dc-be4d-991985355919",
    "f3-contact": "https://github.com/user-attachments/assets/021a8437-1c1f-416c-b764-bc7bf114ca48",
    "f4-hero": "https://github.com/user-attachments/assets/c4aa7617-781a-4244-925a-58aab44e4ef0",
    "f4-group": "https://github.com/user-attachments/assets/6f7c43e2-feaa-47fa-9fe9-10e677a200dc",
    "f4-card": "https://github.com/user-attachments/assets/1127a39a-ed85-474c-84e1-a778ee44e429",
}
LOCAL = {
    "shared-corridor": ROOT / "assets/l3/lipotmez-opni-corridor.jpg",
    "f1-overgrowth": ROOT / "assets/l4/01-overgrowth.jpg",
    "f1-stairwell": ROOT / "assets/l4/03-stairwell.jpg",
    "f1-daylight": ROOT / "assets/l4/05-daylight.jpg",
    "f4-contact": ROOT / "assets/f4-contact-door.webp",
}
sources = {}
for name, url in REMOTE.items():
    req = Request(url, headers={"User-Agent": "website-psychotherapie image optimizer"})
    with urlopen(req, timeout=60) as response:
        data = response.read()
        if response.status != 200 or not data:
            raise RuntimeError(f"Could not download {name}: HTTP {response.status}")
    sources[name] = Image.open(BytesIO(data))
for name, path in LOCAL.items():
    if not path.is_file():
        raise FileNotFoundError(path)
    sources[name] = Image.open(path)

def normalized(im):
    im = ImageOps.exif_transpose(im).convert("RGB")
    return im

def save_variant(im, name, width, quality=80):
    im = normalized(im)
    if im.width > width:
        height = round(im.height * width / im.width)
        im = im.resize((width, height), Image.Resampling.LANCZOS)
    path = OUT / f"{name}-{width}.webp"
    im.save(path, "WEBP", quality=quality, method=6)
    return path

# Large CSS backgrounds; smaller responsive sources for foreground photographs.
for name, source in sources.items():
    im = normalized(source)
    if name.endswith(("-hero", "-group")) or name.startswith(("shared-", "f1-")):
        save_variant(im, name, 1600, 79)
    else:
        for width, quality in [(420, 68), (640, 76), (960, 80)]:
            save_variant(im, name, width, quality)

def replace_img(source, old, name, alt_class):
    # Preserve the existing alt, classes and loading attributes; change only src and add srcset/sizes.
    pattern = re.compile(r'(<img\\b[^>]*?src=["\\'])' + re.escape(old) + r'(["\\'][^>]*>)')
    def sub(m):
        tag = m.group(0)
        tag = tag.replace(old, f"../../assets/finalists/{name}-640.webp")
        tag = tag[:-1] + f' srcset="../../assets/finalists/{name}-420.webp 420w, ../../assets/finalists/{name}-640.webp 640w, ../../assets/finalists/{name}-960.webp 960w" sizes="{alt_class}">'
        return tag
    result, count = pattern.subn(sub, source, count=1)
    if count != 1:
        raise RuntimeError(f"Expected one img for {name}; found {count}")
    return result

pages = {
    "f1": ROOT / "sites/f1/index.html",
    "f2": ROOT / "sites/f2/index.html",
    "f3": ROOT / "sites/f3/index.html",
    "f4": ROOT / "sites/f4/index.html",
}
report = {}
for key, path in pages.items():
    text = path.read_text(encoding="utf-8")
    before = len(text.encode("utf-8"))
    # F1/F2 local CSS assets and preload.
    if key in ("f1", "f2"):
        text = text.replace("../../assets/l3/lipotmez-opni-corridor.jpg", "../../assets/finalists/shared-corridor-1600.webp")
    if key == "f1":
        for old, new in [
            ("../../assets/l4/01-overgrowth.jpg", "../../assets/finalists/f1-overgrowth-1600.webp"),
            ("../../assets/l4/03-stairwell.jpg", "../../assets/finalists/f1-stairwell-1600.webp"),
            ("../../assets/l4/05-daylight.jpg", "../../assets/finalists/f1-daylight-1600.webp"),
        ]:
            text = text.replace(old, new)
    if key == "f2":
        text = text.replace("../../assets/l4/05-daylight.jpg", "../../assets/finalists/f1-daylight-1600.webp")
    if key == "f3":
        for old, new in [
            (REMOTE["f3-hero"], "../../assets/finalists/f3-hero-1600.webp"),
            (REMOTE["f3-group"], "../../assets/finalists/f3-group-1600.webp"),
        ]:
            text = text.replace(old, new)
        text = replace_img(text, REMOTE["f3-card"], "f3-card", "(max-width: 700px) 72vw, 32vw")
        text = replace_img(text, REMOTE["f3-contact"], "f3-contact", "(max-width: 700px) 42vw, 18vw")
    if key == "f4":
        for old, new in [
            (REMOTE["f4-hero"], "../../assets/finalists/f4-hero-1600.webp"),
            (REMOTE["f4-group"], "../../assets/finalists/f4-group-1600.webp"),
        ]:
            text = text.replace(old, new)
        text = replace_img(text, REMOTE["f4-card"], "f4-card", "(max-width: 700px) 72vw, 32vw")
        text = replace_img(text, "../../assets/f4-contact-door.webp", "f4-contact", "(max-width: 700px) 42vw, 18vw")
    if key in ("f3", "f4"):
        text = text.replace('href="' + REMOTE[key+"-hero"] + '"', 'href="../../assets/finalists/' + key + '-hero-1600.webp"')
    path.write_text(text, encoding="utf-8")
    report[key] = {"html_bytes_before": before, "html_bytes_after": path.stat().st_size}

sizes = {p.name: p.stat().st_size for p in OUT.glob("*.webp")}
summary = {"files": len(sizes), "total_bytes": sum(sizes.values()), "outputs": sizes, "pages": report}
print(json.dumps(summary, indent=2))
