# 🚀 Guía Rápida: Iniciar Aplicación en Docker

## Pasos para Iniciar

### 1. Verificar que Docker esté instalado y funcionando

```powershell
docker --version
docker-compose --version
```

### 2. Navegar a la raíz del proyecto

```powershell
cd C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app
```

### 3. (Opcional) Crear archivo .env

Si quieres configurar variables de entorno personalizadas, crea un archivo `.env` en la raíz:

```env
JWT_SECRET=mi-clave-secreta-super-segura-123
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
```

**Nota**: Si no creas el `.env`, se usarán valores por defecto.

### 4. Construir e iniciar los contenedores

```powershell
docker-compose up -d --build
```

Este comando:
- `-d`: Ejecuta en segundo plano (detached mode)
- `--build`: Construye las imágenes antes de iniciar

### 5. Verificar que los contenedores estén ejecutándose

```powershell
docker-compose ps
```

Deberías ver 3 contenedores:
- `universidad-mongodb`
- `universidad-backend`
- `universidad-frontend`

### 6. Ver los logs (opcional)

```powershell
# Ver todos los logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

## Acceder a la Aplicación

Una vez iniciados los contenedores:

- 🌐 **Frontend**: http://localhost
- 🔧 **Backend API**: http://localhost:3000
- 📚 **Swagger (Documentación)**: http://localhost:3000/api
- 🗄️ **MongoDB**: localhost:27017

## Comandos Útiles

### Detener los contenedores
```powershell
docker-compose down
```

### Detener y eliminar volúmenes (incluye datos de MongoDB)
```powershell
docker-compose down -v
```

### Reiniciar un servicio específico
```powershell
docker-compose restart backend
docker-compose restart frontend
```

### Reconstruir sin caché
```powershell
docker-compose build --no-cache
docker-compose up -d
```

### Ver el estado de los contenedores
```powershell
docker-compose ps
```

### Ejecutar comandos dentro de un contenedor
```powershell
# Acceder al shell del backend
docker-compose exec backend sh

# Ejecutar un script de seed
docker-compose exec backend npm run seed
```

## Solución de Problemas

### Si los puertos están ocupados

```powershell
# Verificar qué está usando el puerto 80
netstat -ano | findstr :80

# Verificar qué está usando el puerto 3000
netstat -ano | findstr :3000
```

### Si hay errores al construir

```powershell
# Limpiar todo y reconstruir
docker-compose down -v
docker system prune -a
docker-compose up -d --build
```

### Si el backend no se conecta a MongoDB

Espera unos segundos después de iniciar los contenedores para que MongoDB esté listo. El backend tiene `depends_on` configurado, pero a veces necesita un poco más de tiempo.

