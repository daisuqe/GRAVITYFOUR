"""Local test server (not for production).

Windows' Python can send .js as text/plain, which makes service worker registration fail,
so this sends .js as text/javascript and .webmanifest as application/manifest+json.

    python data/serve.py [port]
"""

import functools
import http.server
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8899


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".webmanifest": "application/manifest+json",
        ".woff": "font/woff",
        ".svg": "image/svg+xml",
    }


handler = functools.partial(Handler, directory=str(ROOT))
with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler) as server:
    print(f"Serving {ROOT} at http://127.0.0.1:{PORT}/")
    server.serve_forever()
