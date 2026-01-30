@echo off
REM Start the Valentine App
REM This script starts both backend and frontend servers

echo.
echo ===================================
echo   Valentine Love App Startup
echo ===================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed!
    pause
    exit /b 1
)

REM Start backend server in a new terminal
echo [1/2] Starting Backend Server on port 5000...
start cmd /k "cd /d D:\valentine-love-app\backend && npm start"

REM Wait a bit for backend to start
timeout /t 2 /nobreak

REM Start frontend server in a new terminal
echo [2/2] Starting Frontend Server on port 8080...
start cmd /k "cd /d D:\valentine-love-app\frontend && npx http-server -p 8080"

REM Wait a bit for frontend to start
timeout /t 3 /nobreak

REM Open browser
echo.
echo ===================================
echo   Opening http://localhost:8080
echo ===================================
echo.
start http://localhost:8080

echo.
echo Both servers are running!
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:8080
echo.
pause
