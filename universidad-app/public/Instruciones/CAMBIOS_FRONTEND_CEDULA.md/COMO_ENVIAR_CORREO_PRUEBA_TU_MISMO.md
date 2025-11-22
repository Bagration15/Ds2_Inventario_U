# 📧 Cómo Enviar Correo de Prueba - Guía Paso a Paso

## ✅ Confirmación: ¡El correo de prueba ya fue enviado exitosamente!

El sistema ya envió un correo de prueba a `anyo1515@gmail.com` y lo recibiste correctamente. Ahora te explico cómo puedes hacerlo tú mismo.

---

## 🎯 Método 1: Usando el Script del Backend (Recomendado) ⭐

### Paso 1: Abrir Terminal en la Carpeta Backend

1. **Abre PowerShell o CMD**
2. **Navega a la carpeta backend:**
   ```powershell
   cd C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app\backend
   ```

### Paso 2: Ejecutar el Script de Correo de Prueba

**Opción A: Enviar a tu email (el que configuraste)**
```powershell
npm run enviar:correo-prueba anyo1515@gmail.com
```

**Opción B: Enviar a otro email**
```powershell
npm run enviar:correo-prueba otro-email@ejemplo.com
```

**Opción C: Enviar al email por defecto (admin@universidad.edu)**
```powershell
npm run enviar:correo-prueba
```

### Paso 3: Ver el Resultado

Deberías ver algo como esto:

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

### Paso 4: Revisar tu Correo

1. **Abre tu Gmail** (o el email que especificaste)
2. **Revisa la bandeja de entrada**
3. **Si no aparece, revisa la carpeta de spam**
4. **Busca el asunto:** "✅ Prueba de Correo - Sistema de Gestión Universitaria"

---

## 🎯 Método 2: Usando el Endpoint API (Desde Postman/Insomnia)

### Paso 1: Obtener Token de Administrador

**Primero necesitas hacer login para obtener un token:**

**Usando PowerShell:**
```powershell
# Hacer login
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

### Paso 2: Enviar Correo de Prueba

**Usando PowerShell:**
```powershell
# Usar el token obtenido en el paso anterior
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

### Paso 3: Verificar Respuesta

**Respuesta exitosa:**
```json
{
  "success": true,
  "mensaje": "Correo de prueba enviado exitosamente a anyo1515@gmail.com"
}
```

---

## 🎯 Método 3: Usando el Formulario SMTP Test (Herramienta Externa)

Ya probaste este método exitosamente. Aquí tienes el resumen:

### Configuración:

1. **Servidor SMTP:** `smtp.gmail.com`
2. **Puerto:** `587`
3. **Seguridad:** `TLS`
4. **Nombre de usuario:** `anyo1515@gmail.com`
5. **Contraseña:** `kcfs phvy mtfk fstb`
6. **De:** `anyo1515@gmail.com`
7. **A:** `anyo1515@gmail.com` (o el email que quieras probar)
8. **Clic en "Pruébalo"**

---

## 📋 Checklist Rápido

Antes de enviar un correo de prueba, verifica:

- [ ] Backend corriendo (si usas el script o API)
- [ ] Archivo `.env` existe en `backend/`
- [ ] Variables SMTP configuradas correctamente en `.env`
- [ ] Contraseña de aplicación de Gmail válida
- [ ] Conexión a internet activa

---

## 🚀 Ejemplo Completo (Método 1 - Recomendado)

**Comandos completos para copiar y pegar:**

```powershell
# 1. Ir a la carpeta backend
cd C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app\backend

# 2. Enviar correo de prueba
npm run enviar:correo-prueba anyo1515@gmail.com

# 3. Esperar el resultado
# Deberías ver: ✅ Correo de prueba enviado exitosamente

# 4. Revisar tu correo
# Abre Gmail y busca el correo de prueba
```

---

## ❌ Solución de Problemas Comunes

### Error: "Missing credentials for PLAIN"

**Causa:** El archivo `.env` no existe o no tiene las variables SMTP

**Solución:**
1. Verifica que `backend/.env` exista
2. Verifica que tenga estas variables:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=anyo1515@gmail.com
   SMTP_PASS=kcfs phvy mtfk fstb
   SMTP_FROM=anyo1515@gmail.com
   ```

### Error: "Invalid login" o "Username and Password not accepted"

**Causa:** Contraseña de aplicación incorrecta o expirada

**Solución:**
1. Ve a: https://myaccount.google.com/apppasswords
2. Genera una nueva contraseña de aplicación
3. Actualiza `SMTP_PASS` en `backend/.env` con la nueva contraseña

### Error: "Connection timeout"

**Causa:** Backend no está corriendo o problemas de conexión

**Solución:**
1. Inicia el backend:
   ```powershell
   cd backend
   npm run start:dev
   ```
2. Espera a ver: `🚀 Servidor ejecutándose en http://localhost:3000`
3. Luego ejecuta el script de correo de prueba

### El correo no llega

**Causa:** Gmail marca correos automáticos como spam

**Solución:**
1. Revisa la carpeta de **spam** en Gmail
2. Si está ahí, márcalo como "No es spam"
3. El correo debería llegar en unos segundos o minutos

---

## 📚 Archivos Creados para Ti

1. **`backend/src/scripts/enviar-correo-prueba.ts`** - Script para enviar correo
2. **`backend/.env`** - Configuración SMTP (ya está creado)
3. **`PASO_A_PASO_ENVIAR_CORREO.md`** - Guía detallada paso a paso
4. **`INSTRUCCIONES_SMTP_TEST.md`** - Instrucciones para el formulario SMTP Test
5. **`GUIA_CONFIGURACION_CORREO.md`** - Guía completa de configuración

---

## ✅ Estado Actual

- ✅ **Archivo `.env` creado** con la configuración SMTP correcta
- ✅ **Script de correo de prueba funcionando**
- ✅ **Primer correo de prueba enviado exitosamente**
- ✅ **Correo recibido en Gmail** (`anyo1515@gmail.com`)
- ✅ **Configuración SMTP verificada y funcionando**

---

## 🎉 ¡Listo!

Ahora puedes enviar correos de prueba cuando quieras usando cualquiera de los métodos explicados arriba.

**El método más fácil es el Método 1 (Script del Backend):**

```powershell
cd backend
npm run enviar:correo-prueba anyo1515@gmail.com
```

¡Es así de simple! 🚀

