@echo off
echo Starting local HTTP server for 3D car models...
echo.
echo Server will be available at: http://localhost:8000
echo To view the 3D models, open: http://localhost:8000/simple-working-3d.html
echo.
echo Press Ctrl+C to stop the server
echo.
python -m http.server 8000
pause