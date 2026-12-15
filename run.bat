@echo off
cd /d %~dp0
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting dev server - open the URL Vite prints, usually http://localhost:5173/
call npm run dev
pause
