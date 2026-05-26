@echo off
echo ================================
echo Weather Dashboard Backend Setup
echo ================================
echo.

echo [1/3] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK
echo.

echo [2/3] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)
echo Dependencies: OK
echo.

echo [3/3] Setup complete!
echo.
echo ================================
echo Next Steps:
echo ================================
echo 1. Make sure MongoDB is installed and running
echo 2. Configure .env file if needed
echo 3. Run: npm run dev
echo.
echo For detailed instructions, see SETUP_INSTRUCTIONS.md
echo.
pause
