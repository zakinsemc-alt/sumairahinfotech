@echo off
title Sumairah Infotech - Sync Website to GitHub
cd /d "%~dp0"

set "PATH=%PATH%;C:\Program Files\Git\cmd"

echo ===================================================
echo     Sumairah Infotech - Sync Updates to GitHub
echo ===================================================
echo.

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    pause
    exit /b 1
)

node sync-github.js %*
echo.
pause
