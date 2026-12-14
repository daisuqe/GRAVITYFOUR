"""Write the list of files the service worker stores for offline play into sw.js."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SW = ROOT / "sw.js"

assets = ["./", "index.html", "help.html", "style.css", "manifest.webmanifest", "yodaka.woff", "trophy.svg"]
assets += sorted(p.name for p in ROOT.glob("*.js") if p.name != "sw.js")
assets += sorted(p.name for p in ROOT.glob("*.png"))
assets += sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / "characters").rglob("*.png"))

missing = [a for a in assets if a != "./" and not (ROOT / a).is_file()]
assert not missing, missing

text = SW.read_text(encoding="utf8")
start, end = "// BEGIN ASSETS\n", "// END ASSETS\n"
head, rest = text.split(start, 1)
_, tail = rest.split(end, 1)
body = "const ASSETS = [\n" + "".join(f"  {json.dumps(a)},\n" for a in assets) + "];\n"
SW.write_bytes((head + start + body + end + tail).encode("utf8"))
print(f"sw.js: {len(assets)} files")
