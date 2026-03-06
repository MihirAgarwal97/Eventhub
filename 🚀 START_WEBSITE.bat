@echo off
title EventHub - Starting...
color 0B

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║              🎟️  EVENTHUB - STARTING...                   ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Check if PHP is installed
php -v >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo ❌ ERROR: PHP is not installed!
    echo.
    echo Please install PHP first:
    echo 1. Download from: https://windows.php.net/download/
    echo 2. Or install XAMPP from: https://www.apachefriends.org/
    echo.
    pause
    exit
)

echo ✅ PHP is installed
echo.

REM Kill any existing PHP server on port 8000
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do taskkill /F /PID %%a >nul 2>&1

echo 🚀 Starting PHP Server...
echo.

REM Start PHP server in background
cd /d "%~dp0"
start /B php -S localhost:8000 >nul 2>&1

REM Wait for server to start
timeout /t 3 /nobreak >nul

echo ✅ Server started successfully!
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║                                                            ║
echo ║     🌐 Your website is now running at:                    ║
echo ║                                                            ║
echo ║        👉 http://localhost:8000                           ║
echo ║                                                            ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 🌐 Opening browser...
echo.

REM Open browser
start http://localhost:8000

echo ✅ Done! Your website is ready to use.
echo.
echo 📋 You can now:
echo    • Register new account
echo    • Login
echo    • Browse events
echo    • Book tickets
echo    • View bookings
echo.
echo ⚠️  IMPORTANT: Keep this window open!
echo    Closing this window will stop the server.
echo.
echo Press any key to stop the server and exit...
pause >nul

REM Stop server
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do taskkill /F /PID %%a >nul 2>&1

echo.
echo ✅ Server stopped. Goodbye!
timeout /t 2 >nul
