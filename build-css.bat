@echo off
cd /d "%~dp0"
call npm install
call npm run build:css
echo Done: tailwind.css created. Keep it next to the HTML file.
pause
