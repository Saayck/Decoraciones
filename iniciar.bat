@echo off
cd /d "%~dp0"
echo Abriendo las flores en http://localhost:8000
echo Cierra esta ventana para detener el servidor.
start "" http://localhost:8000
python -m http.server 8000 --bind 127.0.0.1
pause
