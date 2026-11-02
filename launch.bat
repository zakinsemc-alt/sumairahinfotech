@echo off
title Sumairah Infotech Website Launcher
cd /d "%~dp0"

echo ===================================================
echo     Sumairah Infotech - Compile ^& Launch
echo ===================================================
echo.

:: Check if Node is installed
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Compiling website...
    node build.js
    echo.
    echo Launching website server...
    node launch.js
    goto end
)

:: Fallback if Node is not in path
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo Launching local server via Python...
    start http://localhost:8080
    python -m http.server 8080
    goto end
)

:: Direct browser launch fallback
echo Opening index.html directly in browser...
start index.html

:end
pause
