@echo off
setlocal
cd /d "%~dp0"
set "preview=http://127.0.0.1:3002/"
curl.exe -fs --max-time 2 "%preview%" >nul
if not errorlevel 1 goto open
if not exist out\index.html (
    call npm.cmd run build
    if errorlevel 1 goto failed
)
title Portfolio preview - keep this window open
echo Keep this window open while using the portfolio.
start "" /b powershell.exe -NoProfile -Command "for ($i=0; $i -lt 30; $i++) { try { Invoke-WebRequest -UseBasicParsing -Uri '%preview%' -TimeoutSec 2 | Out-Null; Start-Process '%preview%'; break } catch { Start-Sleep -Milliseconds 500 } }"
node node_modules\serve\build\main.js out --listen tcp://127.0.0.1:3002 --no-clipboard --no-port-switching
if errorlevel 1 goto failed
exit /b 0
:open
start "" "%preview%"
exit /b 0
:failed
echo Could not open the portfolio. Check the preview window for errors.
pause
exit /b 1
