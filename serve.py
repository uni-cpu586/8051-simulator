import http.server, os, sys

BASE = os.path.dirname(os.path.abspath(__file__))
SERVE_DIR = os.path.join(BASE, "src") if os.path.isdir(os.path.join(BASE, "src")) else BASE
os.chdir(SERVE_DIR)
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8051

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

http.server.ThreadingHTTPServer(("127.0.0.1", PORT), NoCacheHandler).serve_forever()
