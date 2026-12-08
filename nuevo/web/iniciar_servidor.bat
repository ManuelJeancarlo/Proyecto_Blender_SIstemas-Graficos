@echo off
cd /d "%~dp0"
echo Servidor local en http://localhost:8000/  (Ctrl+C para detener)
start "" http://localhost:8000/
python -m http.server 8000
