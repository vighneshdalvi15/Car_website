#!/usr/bin/env python3
"""
Simple HTTP server to serve the car 3D models locally
Run this to avoid CORS issues with local file serving
"""

import http.server
import socketserver
import os
import webbrowser
from threading import Timer

PORT = 8080

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', '*')
        super().end_headers()

def open_browser():
    webbrowser.open(f'http://localhost:{PORT}')

if __name__ == "__main__":
    # Change to the directory containing this script
    web_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(web_dir)
    
    # Start the server
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🚗 Car 3D Models Server")
        print(f"📡 Server running at http://localhost:{PORT}")
        print(f"📂 Serving files from: {web_dir}")
        print(f"🌐 Opening browser in 2 seconds...")
        print(f"🛑 Press Ctrl+C to stop the server")
        
        # Open browser after 2 seconds
        Timer(2.0, open_browser).start()
        
        # Start serving
        httpd.serve_forever()