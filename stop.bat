@echo off
echo 🛑 Deteniendo Notes App...

REM Matar procesos en puerto 3000
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do taskkill /F /PID %%a 2>nul

REM Matar procesos en puerto 5173
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5173 ^| findstr LISTENING') do taskkill /F /PID %%a 2>nul

echo ✅ Aplicación detenida
pause