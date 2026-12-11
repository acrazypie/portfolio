#!/usr/bin/env python3
"""Local preview server that matches GitHub Pages' clean URLs.

/apps/tegola resolves to apps/tegola.html, the same as on GitHub Pages.
Plain `python3 -m http.server` does not do this, so links in the site
return 404 locally.

Usage: python3 scripts/serve.py [port]   (default 8765)
"""
import http.server
import os
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))


class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        resolved = super().translate_path(path)
        clean = path.split("?", 1)[0].split("#", 1)[0]
        # A URL without a trailing slash means the file, so prefer "<path>.html"
        # even when a folder of the same name exists (apps/sudoku.html vs apps/sudoku/).
        if not clean.endswith("/") and not os.path.splitext(resolved)[1]:
            if os.path.isfile(resolved + ".html"):
                return resolved + ".html"
        return resolved


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    with http.server.ThreadingHTTPServer(("127.0.0.1", port), CleanURLHandler) as httpd:
        print(f"Serving {ROOT} on http://localhost:{port}")
        httpd.serve_forever()
