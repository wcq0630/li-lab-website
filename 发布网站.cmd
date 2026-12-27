@echo off
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
call npm run update
if errorlevel 1 echo 发布未完成，请检查上方提示。
pause
