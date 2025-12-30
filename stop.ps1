Write-Host "🛑 Deteniendo Notes App..." -ForegroundColor Blue

# Matar procesos en puerto 3000 (Backend)
$backend = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
if ($backend) {
    Stop-Process -Id $backend -Force
    Write-Host "✅ Backend detenido" -ForegroundColor Green
} else {
    Write-Host "⚠️  Backend no estaba corriendo" -ForegroundColor Yellow
}

# Matar procesos en puerto 5173 (Frontend)
$frontend = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess
if ($frontend) {
    Stop-Process -Id $frontend -Force
    Write-Host "✅ Frontend detenido" -ForegroundColor Green
} else {
    Write-Host "⚠️  Frontend no estaba corriendo" -ForegroundColor Yellow
}

Write-Host "👋 Aplicación detenida correctamente" -ForegroundColor Green