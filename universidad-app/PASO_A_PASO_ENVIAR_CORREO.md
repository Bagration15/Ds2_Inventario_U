# 📧 Paso a Paso Detallado: Enviar Correo de Prueba

## 🎯 Objetivo
Enviar tu primer correo de prueba desde el sistema para verificar que la configuración SMTP está funcionando correctamente.

---

## ✅ Requisitos Previos

1. **Backend configurado y corriendo**
2. **Variables de entorno configuradas** en `backend/.env`
3. **Base de datos conectada**
4. **Usuario administrador creado** (puedes usar `npm run seed:usuarios`)

---

## 📋 Paso 1: Crear/Verificar Variables de Entorno

### 1.1. Crear archivo `.env` (si no existe)

**Ubicación:** `C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app\backend\.env`

Si el archivo NO existe, créalo en la carpeta `backend/`:

1. **Abre tu editor de código** (VS Code)
2. **Crea un nuevo archivo** llamado `.env` en la carpeta `backend/`
3. **Copia el siguiente contenido:**

```env
# Configuración de Base de Datos MongoDB
MONGODB_URI=mongodb+srv://Proyecto_DS_II:5tGOjQkDhH67sf9t@cluster0.uux2ndk.mongodb.net/registro-universidad?retryWrites=true&w=majority&appName=Cluster0

# Configuración del Servidor
PORT=3000

# Configuración JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=24h

# Configuración SMTP para envío de emails
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=anyo1515@gmail.com
SMTP_PASS=tsrib sdij hfyv slfa
SMTP_FROM=anyo1515@gmail.com
```

4. **Guarda el archivo** (Ctrl + S)

### 1.2. Verificar o actualizar credenciales SMTP

**⚠️ IMPORTANTE:**
- `SMTP_USER`: Tu email de Gmail (actualiza si es diferente)
- `SMTP_PASS`: Tu contraseña de aplicación de Gmail (no tu contraseña normal)
- Si no tienes contraseña de aplicación o la actual no funciona, sigue el **Paso 1.3**

### 1.3. Generar Contraseña de Aplicación (Si es necesario)

Si no tienes una contraseña de aplicación de Gmail:

1. **Abre tu navegador** y ve a: https://myaccount.google.com/apppasswords
2. **Inicia sesión** con tu cuenta de Gmail
3. Si te pide verificación en 2 pasos:
   - Ve a: https://myaccount.google.com/security
   - Activa "Verificación en dos pasos" (si no está activada)
   - Vuelve a: https://myaccount.google.com/apppasswords
4. **Genera una contraseña:**
   - Selecciona "Correo" en el primer dropdown
   - Selecciona "Otro (nombre personalizado)" en el segundo dropdown
   - Escribe: "Universidad App"
   - Haz clic en "Generar"
5. **Copia la contraseña** (16 caracteres, puede tener espacios)
6. **Actualiza** `SMTP_PASS` en tu archivo `.env` con esta contraseña

**Ejemplo de contraseña generada:**
```
tsrib sdij hfyv slfa
```
(Nota: Puede tener espacios o no, ambos funcionan)

---

## 📋 Paso 2: Verificar que el Backend Está Corriendo

### 2.1. Opción A: Backend corriendo localmente

Abre una terminal en la carpeta `backend` y verifica:

```powershell
# Navegar a la carpeta backend
cd backend

# Verificar que el backend está corriendo
# Deberías ver un mensaje como: "🚀 Servidor ejecutándose en http://localhost:3000"
```

Si NO está corriendo, inícialo:

```powershell
cd backend
npm run start:dev
```

Espera hasta ver: `🚀 Servidor ejecutándose en http://localhost:3000`

### 2.2. Opción B: Backend en Docker

Si usas Docker, verifica que el contenedor esté corriendo:

```powershell
docker ps
```

Deberías ver un contenedor del backend corriendo.

---

## 📋 Paso 3: Enviar Correo de Prueba (Método 1: Script Directo) ⭐ RECOMENDADO

### 3.1. Abrir Terminal en Backend

Abre PowerShell o CMD en la carpeta `backend`:

```powershell
cd C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app\backend
```

### 3.2. Ejecutar Script de Correo de Prueba

```powershell
# Enviar correo de prueba a un email específico
npm run enviar:correo-prueba tu-email@gmail.com

# O enviar al email del admin por defecto
npm run enviar:correo-prueba
```

**Ejemplo completo:**

```powershell
npm run enviar:correo-prueba anyo1515@gmail.com
```

### 3.3. Ver Resultado

Deberías ver algo como:

```
📧 Enviando correo de prueba...

📬 Destinatario: anyo1515@gmail.com
⏳ Enviando...

1️⃣  Verificando configuración SMTP...
   ✅ Configuración SMTP válida

2️⃣  Enviando correo de prueba...
   ✅ Correo de prueba enviado exitosamente a anyo1515@gmail.com

🎉 ¡Correo de prueba enviado exitosamente!
📬 Revisa la bandeja de entrada de: anyo1515@gmail.com
   (También revisa la carpeta de spam si no aparece)

✅ Proceso completado
```

### 3.4. Revisar el Correo

1. **Abre tu email** (anyo1515@gmail.com o el que especificaste)
2. **Revisa la bandeja de entrada**
3. **Si no aparece, revisa la carpeta de spam**
4. **Busca el asunto:** "✅ Prueba de Correo - Sistema de Gestión Universitaria"

**El correo debería tener:**
- Diseño HTML profesional
- Información de configuración SMTP
- Confirmación de que todo está funcionando

---

## 📋 Paso 4: Enviar Correo de Prueba (Método 2: Endpoint API)

### 4.1. Obtener Token de Administrador

Primero, necesitas hacer login para obtener un token:

```powershell
# Opción A: Usando PowerShell
$body = @{
    email = "admin@universidad.edu"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body

$token = $response.access_token
Write-Host "Token obtenido: $($token.Substring(0,50))..."
```

**O usando Postman/Insomnia:**
1. **POST** `http://localhost:3000/api/auth/login`
2. **Body (JSON):**
   ```json
   {
     "email": "admin@universidad.edu",
     "password": "admin123"
   }
   ```
3. **Copia el `access_token`** de la respuesta

### 4.2. Enviar Correo de Prueba

```powershell
# Usando PowerShell
$headers = @{
    Authorization = "Bearer $token"
    "Content-Type" = "application/json"
}

$body = @{
    email = "anyo1515@gmail.com"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3000/api/notificaciones/enviar-prueba" `
    -Method POST `
    -Headers $headers `
    -Body $body

Write-Host ($response | ConvertTo-Json -Depth 10)
```

**O usando Postman/Insomnia:**
1. **POST** `http://localhost:3000/api/notificaciones/enviar-prueba`
2. **Headers:**
   - `Authorization: Bearer TU_TOKEN_AQUI`
   - `Content-Type: application/json`
3. **Body (JSON):**
   ```json
   {
     "email": "anyo1515@gmail.com"
   }
   ```
4. **Envía la petición**

### 4.3. Respuesta Esperada

**Si es exitoso:**
```json
{
  "success": true,
  "mensaje": "Correo de prueba enviado exitosamente a anyo1515@gmail.com"
}
```

**Si hay error:**
```json
{
  "success": false,
  "error": "Error al enviar email de prueba",
  "detalle": "Mensaje de error específico"
}
```

---

## 🔍 Solución de Problemas

### ❌ Error: "Invalid login" o "Authentication failed"

**Causa:** Contraseña incorrecta o no estás usando contraseña de aplicación.

**Solución:**
1. Verifica que `SMTP_USER` y `SMTP_PASS` sean correctos
2. Asegúrate de usar una **contraseña de aplicación** para Gmail, no tu contraseña normal
3. Regenera la contraseña de aplicación si es necesario

### ❌ Error: "Connection timeout" o "ECONNREFUSED"

**Causa:** Backend no está corriendo o hay problemas de conexión.

**Solución:**
1. Verifica que el backend esté corriendo: `http://localhost:3000/api`
2. Si usas Docker, verifica que el contenedor esté corriendo: `docker ps`
3. Verifica tu conexión a internet

### ❌ Error: "Configuración SMTP no es válida"

**Causa:** Variables de entorno incorrectas o faltantes.

**Solución:**
1. Verifica que el archivo `.env` exista en `backend/`
2. Verifica que todas las variables estén configuradas:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASS`
3. Reinicia el backend después de cambiar `.env`

### ❌ El correo no llega

**Causa:** Gmail marca correos automáticos como spam.

**Solución:**
1. Revisa la carpeta de **spam**
2. Si está en spam, márcalo como "No es spam"
3. El correo debería llegar en unos segundos o minutos

---

## ✅ Checklist Final

- [ ] Variables de entorno configuradas en `.env`
- [ ] Gmail: Verificación en 2 pasos activada
- [ ] Gmail: Contraseña de aplicación generada
- [ ] Backend corriendo (local o Docker)
- [ ] Script de prueba ejecutado exitosamente
- [ ] Correo recibido en bandeja de entrada (o spam)
- [ ] Correo tiene diseño HTML profesional
- [ ] Correo muestra información de configuración SMTP

---

## 🎉 ¡Listo!

Si seguiste todos los pasos y recibiste el correo, **¡felicidades!** 🎉

Tu sistema de correo está configurado y funcionando correctamente. Esto cumple con el **requisito de la Entrega 1: Prueba de envío de correo desde el sistema**.

---

## 📚 Siguiente Paso

Ahora que tienes el correo funcionando, puedes:

1. **Integrar correos automáticos** al crear docentes
2. **Enviar notificaciones** cuando un docente falte
3. **Personalizar plantillas** de correo

¡Todo está listo para continuar con las siguientes entregas! 🚀

