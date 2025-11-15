# 📖 Instrucciones para Iniciar en Docker

## ⚠️ IMPORTANTE: Antes de comenzar

**Docker Desktop debe estar ejecutándose** antes de iniciar los contenedores.

### Verificar Docker Desktop

1. Abre Docker Desktop desde el menú de inicio
2. Espera a que aparezca el ícono de Docker en la bandeja del sistema (abajo a la derecha)
3. Verifica que el estado sea "Running" (Verde)

## 🚀 Método 1: Usando el Script PowerShell (Recomendado)

1. Abre PowerShell en la raíz del proyecto
2. Ejecuta:
   ```powershell
   .\iniciar-docker.ps1
   ```

## 🚀 Método 2: Comandos Manuales

### Paso 1: Abrir PowerShell
Abre PowerShell en la raíz del proyecto:
```
C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app
```

### Paso 2: Verificar Docker
```powershell
docker --version
docker ps
```

Si `docker ps` da error, Docker Desktop no está ejecutándose. Inícialo primero.

### Paso 3: Construir e Iniciar
```powershell
docker-compose up -d --build
```

Este comando:
- Construye las imágenes de backend y frontend
- Descarga la imagen de MongoDB
- Inicia los 3 contenedores en segundo plano

**⏱️ Tiempo estimado**: 5-10 minutos la primera vez (depende de tu conexión)

### Paso 4: Verificar Estado
```powershell
docker-compose ps
```

Deberías ver 3 contenedores con estado "Up":
- `universidad-mongodb`
- `universidad-backend`
- `universidad-frontend`

### Paso 5: Ver Logs (Opcional)
```powershell
# Ver todos los logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
```

Presiona `Ctrl+C` para salir de los logs.

## 🌐 Acceder a la Aplicación

Una vez que los contenedores estén "Up":

| Servicio | URL |
|----------|-----|
| **Frontend** | http://localhost |
| **Backend API** | http://localhost:3000 |
| **Swagger Docs** | http://localhost:3000/api |
| **MongoDB** | localhost:27017 |

## 🔍 Verificar que Todo Funciona

### 1. Verificar Frontend
Abre en el navegador: http://localhost
- Deberías ver la aplicación React

### 2. Verificar Backend
Abre en el navegador: http://localhost:3000/api
- Deberías ver la documentación Swagger

### 3. Verificar MongoDB
```powershell
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"
```
- Debería responder: `{ ok: 1 }`

## 🛑 Detener los Contenedores

```powershell
docker-compose down
```

Para detener y eliminar los datos de MongoDB también:
```powershell
docker-compose down -v
```

## 🔄 Reiniciar un Servicio

```powershell
# Reiniciar backend
docker-compose restart backend

# Reiniciar frontend
docker-compose restart frontend

# Reiniciar todos
docker-compose restart
```

## ❌ Solución de Problemas

### Error: "Docker Desktop no está ejecutándose"
**Solución**: Abre Docker Desktop y espera a que esté completamente iniciado.

### Error: "Port already in use"
**Solución**: Algo está usando los puertos 80, 3000 o 27017.
```powershell
# Ver qué está usando el puerto 80
netstat -ano | findstr :80

# Ver qué está usando el puerto 3000
netstat -ano | findstr :3000
```

### Error al construir las imágenes
**Solución**: Limpia y reconstruye
```powershell
docker-compose down -v
docker-compose build --no-cache
docker-compose up -d
```

### El backend no se conecta a MongoDB
**Solución**: Espera unos segundos más. MongoDB necesita tiempo para iniciar.
```powershell
# Ver logs de MongoDB
docker-compose logs mongodb

# Ver logs del backend
docker-compose logs backend
```

### Los contenedores se detienen inmediatamente
**Solución**: Revisa los logs para ver el error
```powershell
docker-compose logs
```

## 📚 Comandos Útiles Adicionales

```powershell
# Ver uso de recursos
docker stats

# Acceder al shell del backend
docker-compose exec backend sh

# Ejecutar un script en el backend
docker-compose exec backend npm run seed

# Ver imágenes creadas
docker images

# Limpiar todo (cuidado: elimina todo)
docker system prune -a
```

## 💡 Tips

1. **Primera vez**: La construcción puede tardar 5-10 minutos
2. **Siguientes veces**: Solo tardará segundos si no hay cambios
3. **Hot Reload**: El backend tiene volúmenes montados para desarrollo
4. **Logs**: Siempre revisa los logs si algo no funciona
5. **Puertos**: Asegúrate de que los puertos 80, 3000 y 27017 estén libres

