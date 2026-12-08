"""Cut the webfonts down to the glyphs the site actually sets.

Run after build.py when copy changes:  cd gen && python3 subset_fonts.py
Originals are kept in assets/fonts/.orig so the subsets can always be regenerated.
"""
import glob, os, re, subprocess, sys, html

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FONTS = os.path.join(ROOT, "assets", "fonts")
ORIG = os.path.join(FONTS, ".orig")

ARABIC_RANGES = [(0x0600, 0x06FF), (0x0750, 0x077F), (0x08A0, 0x08FF),
                 (0xFB50, 0xFDFF), (0xFE70, 0xFEFF)]
EXTRA_LATIN = "—–·’‘“”«»…©®°±×÷→←↑↓≈≠≤≥€£$%&@#*+=/\\|~^`´¨¯¸"


def page_text(pattern):
    chars = set()
    for path in glob.glob(pattern, recursive=True):
        raw = open(path, encoding="utf-8").read()
        raw = re.sub(r"<(script|style)\b.*?</\1>", " ", raw, flags=re.S | re.I)
        chars |= set(html.unescape(re.sub(r"<[^>]+>", " ", raw)))
    return chars


def is_arabic(ch):
    o = ord(ch)
    return any(lo <= o <= hi for lo, hi in ARABIC_RANGES)


def unicodes(chars):
    return ",".join("U+%04X" % ord(c) for c in sorted(chars))


def subset(name, chars):
    src = os.path.join(ORIG, name)
    if not os.path.exists(src):
        print("  missing original for", name); return
    out = os.path.join(FONTS, name)
    before = os.path.getsize(src)
    subprocess.run([sys.executable, "-m", "fontTools.subset", src,
                    "--output-file=" + out, "--flavor=woff2",
                    "--layout-features=*", "--notdef-outline",
                    "--unicodes=" + unicodes(chars)], check=True)
    print("  %-24s %5.1f KB -> %5.1f KB" % (name, before / 1024, os.path.getsize(out) / 1024))


def main():
    latin = set(chr(c) for c in range(0x20, 0x7F)) | set(chr(c) for c in range(0xA0, 0x100))
    latin |= set(EXTRA_LATIN)
    latin |= {c for c in page_text(os.path.join(ROOT, "**", "*.html")) if not is_arabic(c) and ord(c) > 0x7E}
    arabic = {c for c in page_text(os.path.join(ROOT, "ar", "**", "*.html")) if is_arabic(c)}
    arabic |= set(chr(c) for c in range(0x064B, 0x0653))          # tashkeel
    arabic |= set("ـ،؛؟٪٬٠١٢٣٤٥٦٧٨٩")                            # tatweel, punctuation, digits
    arabic |= {"\u200c", "\u200d", "\u200e", "\u200f"}             # joiners and marks
    print("latin glyphs:", len(latin), " arabic glyphs:", len(arabic))
    for name in sorted(os.listdir(ORIG)):
        if "arabic" in name:
            subset(name, arabic | latin)
        else:
            subset(name, latin)


main()
