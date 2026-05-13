@echo off
TITLE Shinta Website Launcher
echo ========================================
echo Starting Shinta Static Server...
echo ========================================

cd /d "%~dp0shinta-nextjs"

echo [1/2] Clearing port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do taskkill /F /PID %%a >nul 2>&1

echo [2/2] Launching Ultra-Stable Server...
echo Please keep this window open.
echo.
node static-server.js

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] The server failed to start. 
    echo Please make sure Node.js is installed.
    pause
)
