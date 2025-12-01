@echo off
echo ========================================
echo  Pizza Sales Dashboard - Git Push
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Git installation...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo Step 1: Initializing Git repository...
git init

echo.
echo Step 2: Configuring Git user (if needed)...
git config user.email "you@example.com" 2>nul
git config user.name "Your Name" 2>nul

echo.
echo Step 3: Adding all files...
git add .

echo.
echo Step 4: Creating initial commit...
git commit -m "Pizza Sales Intelligence Dashboard - Complete Project with Netlify Config"

if errorlevel 1 (
    echo.
    echo ERROR: Commit failed. This might mean:
    echo - No files to commit
    echo - Git user not configured
    echo.
    echo Please configure Git with:
    echo   git config --global user.email "your-email@example.com"
    echo   git config --global user.name "Your Name"
    echo.
    pause
    exit /b 1
)

echo.
echo Step 5: Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/alimuddinshaik/sale-dashboard.git

echo.
echo Step 6: Renaming branch to main...
git branch -M main

echo.
echo Step 7: Pushing to GitHub...
echo (This may ask for authentication)
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo  PUSH FAILED
    echo ========================================
    echo.
    echo If you see authentication errors:
    echo.
    echo Option 1: Use GitHub Desktop (easier)
    echo   Download from: https://desktop.github.com
    echo.
    echo Option 2: Use Personal Access Token
    echo   1. Go to: https://github.com/settings/tokens
    echo   2. Generate new token (classic)
    echo   3. Select 'repo' scope
    echo   4. Use token as password when prompted
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo  SUCCESS!
echo ========================================
echo.
echo Your dashboard is now on GitHub!
echo Repository: https://github.com/alimuddinshaik/sale-dashboard
echo.
echo Next: Netlify will auto-deploy from this repository
echo.
pause
