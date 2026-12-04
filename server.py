from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import webbrowser

HOST = "127.0.0.1"
PORT = 8000

# Serve files from the folder containing this script.
os.chdir(Path(__file__).resolve().parent)

server = ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler)
url = f"http://{HOST}:{PORT}"

print("Drawing Application server is running!")
print(f"Open this address in your browser: {url}")
print("Press Ctrl+C to stop the server.")

try:
    webbrowser.open(url)
    server.serve_forever()
except KeyboardInterrupt:
    print("\nServer stopped.")
finally:
    server.server_close()
