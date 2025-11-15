# Guía de Docker para Sistema Universitario

Este documento explica cómo ejecutar la aplicación completa usando Docker.

## Requisitos Previos

- Docker instalado (versión 20.10 o superior)
- Docker Compose instalado (versión 2.0 o superior)

## Estructura de Contenedores

La aplicación está compuesta por tres servicios:

1. **MongoDB**: Base de datos
2. **Backend**: API NestJS (puerto 3000)
3. **Frontend**: Aplicación React con Nginx (puerto 80)

## Configuración Inicial

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://mongodb:27017/universidad

# JWT Configuration
JWT_SECRET=tu-clave-secreta-muy-segura-aqui
JWT_EXPIRES_IN=24h

# SMTP Configuration (para notificaciones por email)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion

# Application Configuration
NODE_ENV=production
PORT=3000
```

**Nota**: Si no creas el archivo `.env`, se usarán valores por defecto (no recomendado para producción).

## Comandos Docker

### Construir y ejecutar todos los servicios

```bash
docker-compose up -d
```

Este comando:
- Construye las imágenes de backend y frontend
- Inicia MongoDB, backend y frontendcls
- Los ejecuta en segundo plano (`-d`)

### Ver los logs

```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

### Detener los servicios

```bash
docker-compose down
```

### Detener y eliminar volúmenes (incluyendo datos de MongoDB)

```bash
docker-compose down -v
```

### Reconstruir las imágenes

```bash
# Reconstruir sin caché
docker-compose build --no-cache

# Reconstruir y reiniciar
docker-compose up -d --build
```

## Acceso a la Aplicación

Una vez que los contenedores estén ejecutándose:

- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api
- **MongoDB**: localhost:27017

**Nota**: El frontend se comunica con el backend a través del proxy de Nginx configurado en `frontend/nginx.conf`. Las peticiones a `/api` se redirigen automáticamente al backend.

## Desarrollo

### Modo Desarrollo con Hot Reload

Para desarrollo, puedes modificar el `docker-compose.yml` para usar volúmenes que permitan hot reload:

```yaml
backend:
  volumes:
    - ./backend:/app
    - /app/node_modules
```

El backend ya está configurado con este volumen para desarrollo.

### Ejecutar comandos en los contenedores

```bash
# Ejecutar un comando en el backend
docker-compose exec backend npm run seed

# Acceder a la shell del backend
docker-compose exec backend sh

# Acceder a MongoDB
docker-compose exec mongodb mongosh
```

## Solución de Problemas

### Los contenedores no inician

1. Verifica que los puertos 80, 3000 y 27017 no estén en uso:
```bash
# Windows PowerShell
netstat -ano | findstr :80
netstat -ano | findstr :3000
netstat -ano | findstr :27017
```

2. Revisa los logs:
```bash
docker-compose logs
```

### El backend no se conecta a MongoDB

1. Verifica que MongoDB esté ejecutándose:
```bash
docker-compose ps
```

2. Verifica la variable de entorno `MONGODB_URI` en el contenedor:
```bash
docker-compose exec backend env | grep MONGODB
```

### El frontend no se conecta al backend

1. Verifica que el backend esté ejecutándose:
```bash
curl http://localhost:3000/api
```

2. Revisa la configuración de Nginx en `frontend/nginx.conf`

## Producción

Para producción, considera:

1. **Seguridad**:
   - Cambiar `JWT_SECRET` por una clave segura
   - Configurar HTTPS con certificados SSL
   - Restringir acceso a MongoDB desde fuera del contenedor

2. **Rendimiento**:
   - Usar un servidor Nginx reverso proxy
   - Configurar límites de recursos en `docker-compose.yml`
   - Usar imágenes optimizadas

3. **Monitoreo**:
   - Configurar logs centralizados
   - Implementar health checks
   - Configurar alertas

## Estructura de Archivos Docker

```
.
├── docker-compose.yml          # Configuración de todos los servicios
├── backend/
│   ├── Dockerfile              # Imagen del backend
│   └── .dockerignore           # Archivos a ignorar en build
├── frontend/
│   ├── Dockerfile              # Imagen del frontend
│   ├── nginx.conf              # Configuración de Nginx
│   └── .dockerignore          # Archivos a ignorar en build
└── README.DOCKER.md            # Esta guía
```

## Comandos Útiles Adicionales

```bash
# Ver el estado de los contenedores
docker-compose ps

# Reiniciar un servicio específico
docker-compose restart backend

# Ver el uso de recursos
docker stats

# Limpiar imágenes y contenedores no utilizados
docker system prune -a
```

