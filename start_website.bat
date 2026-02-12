@echo off
:: Navigate to backend and start the server
cd /d "c:\Users\Abrar\Downloads\New work\portfolio-website\backend"
start /b cmd /c "npm start"

:: Navigate to frontend and start the Vite dev server
cd /d "c:\Users\Abrar\Downloads\New work\portfolio-website\frontend"
start /b cmd /c "npm run dev"
