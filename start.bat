@echo off
cd /d "%~dp0"
set PORT=8051
title 8051 Simulator Server

netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul
if %errorlevel%==0 (
    echo Server is already running. Opening browser...
    start "" http://localhost:%PORT%/
    timeout /t 3 >nul
    exit /b
)

set "PY=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
if not exist "%PY%" set "PY=python"

echo ==========================================
echo  8051 Simulator: http://localhost:%PORT%/
echo  Close this window to stop the server.
echo ==========================================
start "" http://localhost:%PORT%/
"%PY%" -m http.server %PORT% --bind 127.0.0.1
if errorlevel 1 (
    echo.
    echo Python failed. Trying PowerShell server...
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
)
echo.
echo Server stopped. If you see an error above, please screenshot it.
pause
