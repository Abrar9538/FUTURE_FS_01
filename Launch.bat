@echo off
setlocal

:: Title for the window
title Portfolio Website Launcher

echo ==========================================
echo    Starting Portfolio Website Services
echo ==========================================

:: 1. Check if Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b
)

:: 2. Identify root directory
set "ROOT_DIR=%~dp0"
cd /d "%ROOT_DIR%"

:: 3. Start Backend
echo [1/3] Starting Backend Server...
cd /d "%ROOT_DIR%backend"
:: Check if port 5000 is in use
netstat -ano | findstr :5000 >nul 2>&1
if %errorlevel% == 0 (
    echo [INFO] Port 5000 is already in use. Assuming backend is already running.
) else (
    start "Portfolio-Backend" cmd /c "npm start || pause"
)

:: 4. Start Frontend
echo [2/3] Starting Frontend (Dev mode)...
cd /d "%ROOT_DIR%frontend"
:: Check if port 5173 is in use
netstat -ano | findstr :5173 >nul 2>&1
if %errorlevel% == 0 (
    echo [INFO] Port 5173 is already in use. Assuming frontend is already running.
) else (
    start "Portfolio-Frontend" cmd /c "npm run dev || pause"
)

:: 5. Wait for servers to initialize and open Browser
echo [3/3] Opening browser in 5 seconds...
timeout /t 5 /nobreak >nul
start http://localhost:5173

echo ==========================================
echo    Website is running!
echo    - API: http://localhost:5000
echo    - Frontend: http://localhost:5173
echo ==========================================
echo If the website doesn't load, check the other two terminal windows for errors.
echo You can close this window now.
pause
exit

