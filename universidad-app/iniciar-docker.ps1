# Script para iniciar la aplicación en Docker
# Ejecutar con: .\iniciar-docker.ps1

Write-Host "[INICIANDO] Iniciando aplicacion en Docker..." -ForegroundColor Cyan

# Verificar que Docker este ejecutandose
Write-Host "`n[VERIFICANDO] Verificando Docker..." -ForegroundColor Yellow
try {
    $dockerVersion = docker --version
    Write-Host "[OK] Docker encontrado: $dockerVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Error: Docker no esta instalado o no esta ejecutandose" -ForegroundColor Red
    Write-Host "   Por favor, inicia Docker Desktop y vuelve a intentar" -ForegroundColor Yellow
    exit 1
}

# Verificar que docker-compose este disponible
try {
    $composeVersion = docker-compose --version
    Write-Host "[OK] Docker Compose encontrado: $composeVersion" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Error: Docker Compose no esta disponible" -ForegroundColor Red
    exit 1
}

# Verificar que Docker este corriendo
Write-Host "`n[VERIFICANDO] Verificando que Docker este ejecutandose..." -ForegroundColor Yellow
try {
    docker ps | Out-Null
    Write-Host "[OK] Docker esta ejecutandose" -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Error: Docker Desktop no esta ejecutandose" -ForegroundColor Red
    Write-Host "   Por favor, inicia Docker Desktop y vuelve a intentar" -ForegroundColor Yellow
    exit 1
}

# Construir e iniciar contenedores
Write-Host "`n[CONSTRUYENDO] Construyendo e iniciando contenedores..." -ForegroundColor Yellow
Write-Host "   Esto puede tomar varios minutos la primera vez..." -ForegroundColor Gray

docker-compose up -d --build

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n[OK] Contenedores iniciados correctamente!" -ForegroundColor Green
    Write-Host "`n[ESTADO] Estado de los contenedores:" -ForegroundColor Cyan
    docker-compose ps
    
    Write-Host "`n[ACCESO] Acceso a la aplicacion:" -ForegroundColor Cyan
    Write-Host "   Frontend:     http://localhost" -ForegroundColor White
    Write-Host "   Backend API:  http://localhost:3000" -ForegroundColor White
    Write-Host "   Swagger:      http://localhost:3000/api" -ForegroundColor White
    Write-Host "   MongoDB:      localhost:27017" -ForegroundColor White
    
    Write-Host "`n[LOGS] Para ver los logs:" -ForegroundColor Cyan
    Write-Host "   docker-compose logs -f" -ForegroundColor Gray
    
    Write-Host "`n[STOP] Para detener los contenedores:" -ForegroundColor Cyan
    Write-Host "   docker-compose down" -ForegroundColor Gray
} else {
    Write-Host "`n[ERROR] Error al iniciar los contenedores" -ForegroundColor Red
    Write-Host "   Revisa los logs con: docker-compose logs" -ForegroundColor Yellow
    exit 1
}

