# 📧 Guía Completa: Configuración y Prueba de Correo Electrónico

## 🎯 Entrega 1: Configuración del Servicio de Correo y Prueba de Envío

Esta guía te ayudará a configurar y probar el sistema de envío de correos electrónicos en tu proyecto NestJS.

---

## ✅ Estado Actual del Sistema

### Lo que YA tienes implementado:

1. **✅ NotificacionesModule** - Módulo completo de correo
   - Configurado con **Nodemailer**
   - Usa variables de entorno `SMTP_*`
   - Con autenticación JWT y roles
   - Historial de notificaciones
   - Tareas programadas (cron jobs)

2. **✅ Endpoints disponibles:**
   - `GET /api/notificaciones/verificar-configuracion` - Verificar configuración SMTP
   - `POST /api/notificaciones/enviar-prueba` - **Enviar correo de prueba** ⭐
   - `POST /api/notificaciones/verificar-faltas-manual` - Verificación manual
   - `GET /api/notificaciones/historial` - Historial de notificaciones
   - `GET /api/notificaciones/estadisticas` - Estadísticas

---

## 🔧 Paso 1: Configurar Variables de Entorno

### Opción A: Gmail (Recomendado para desarrollo)

1. **Habilitar verificación en 2 pasos:**
   - Ve a: https://myaccount.google.com/security
   - Activa "Verificación en dos pasos"

2. **Generar contraseña de aplicación:**
   - Ve a: https://myaccount.google.com/apppasswords
   - Selecciona "Correo" y "Otro (nombre personalizado)"
   - Ingresa "Universidad App" y genera la contraseña
   - **Copia la contraseña** (16 caracteres sin espacios, o con espacios según cómo la muestre)

3. **Configurar en `.env` del backend:**
   ```env
   # Configuración SMTP para envío de emails
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=tu-email@gmail.com
   SMTP_PASS=tu-contraseña-de-aplicacion-16-caracteres
   SMTP_FROM=noreply@universidad.edu
   ```

   **Ejemplo:**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=anyo1515@gmail.com
   SMTP_PASS=tsrib sdij hfyv slfa
   SMTP_FROM=anyo1515@gmail.com
   ```

### Opción B: SendGrid (Recomendado para producción)

1. **Crear cuenta en SendGrid:**
   - Regístrate en: https://sendgrid.com/
   - Plan gratuito: 100 emails/día

2. **Obtener API Key:**
   - Ve a Settings → API Keys
   - Crea una nueva API Key con permisos de "Mail Send"

3. **Configurar en `.env`:**
   ```env
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=tu-api-key-de-sendgrid
   SMTP_FROM=noreply@tu-dominio.com
   ```

### Opción C: Amazon SES

1. **Configurar AWS SES**
2. **Configurar en `.env`:**
   ```env
   SMTP_HOST=email-smtp.us-east-1.amazonaws.com
   SMTP_PORT=587
   SMTP_USER=tu-access-key-id
   SMTP_PASS=tu-secret-access-key
   SMTP_FROM=noreply@tu-dominio.com
   ```

---

## 🧪 Paso 2: Verificar Configuración

### Método 1: Usando el endpoint de verificación

**Antes de enviar correos, verifica que la configuración sea correcta:**

```bash
# 1. Obtener token de administrador (haz login primero)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@universidad.edu",
    "password": "tu-password"
  }'

# 2. Verificar configuración SMTP
curl -X GET http://localhost:3000/api/notificaciones/verificar-configuracion \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

**Respuesta exitosa:**
```json
{
  "configuracionValida": true,
  "mensaje": "Configuración de email válida"
}
```

**Respuesta con error:**
```json
{
  "configuracionValida": false,
  "mensaje": "Error en la configuración de email. Verifique las variables de entorno."
}
```

### Método 2: Usando script de prueba

```bash
# Desde el backend
cd backend
npm run test:notificaciones
```

---

## 📨 Paso 3: Enviar Correo de Prueba

### Opción A: Usando el endpoint (Recomendado)

```bash
# 1. Obtener token de administrador
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@universidad.edu","password":"tu-password"}' \
  | grep -o '"access_token":"[^"]*' | cut -d'"' -f4)

# 2. Enviar correo de prueba
curl -X POST http://localhost:3000/api/notificaciones/enviar-prueba \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "tu-email-destino@gmail.com"
  }'
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "mensaje": "Correo de prueba enviado exitosamente a tu-email-destino@gmail.com"
}
```

### Opción B: Usando PowerShell (Windows)

```powershell
# 1. Obtener token
$loginResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"admin@universidad.edu","password":"tu-password"}'

$token = $loginResponse.access_token

# 2. Enviar correo de prueba
Invoke-RestMethod -Uri "http://localhost:3000/api/notificaciones/enviar-prueba" `
  -Method POST `
  -ContentType "application/json" `
  -Headers @{Authorization="Bearer $token"} `
  -Body '{"email":"tu-email-destino@gmail.com"}'
```

### Opción C: Usando Postman o Insomnia

1. **Request:** `POST http://localhost:3000/api/notificaciones/enviar-prueba`
2. **Headers:**
   - `Authorization: Bearer TU_TOKEN_AQUI`
   - `Content-Type: application/json`
3. **Body (JSON):**
   ```json
   {
     "email": "tu-email-destino@gmail.com"
   }
   ```

---

## ✅ Paso 4: Verificar que el Correo Llegó

1. Revisa la bandeja de entrada del email destino
2. Revisa la carpeta de spam (si no aparece en la bandeja principal)
3. El correo debe tener:
   - **Asunto:** "✅ Prueba de Correo - Sistema de Gestión Universitaria"
   - **Contenido HTML** con diseño profesional
   - **Detalles de la configuración SMTP** usada

---

## 🔍 Solución de Problemas Comunes

### Error: "Invalid login" o "Authentication failed"

**Causas:**
- Contraseña incorrecta
- No estás usando contraseña de aplicación (Gmail)
- Credenciales incorrectas

**Solución:**
1. Verifica que `SMTP_USER` y `SMTP_PASS` sean correctos
2. Para Gmail, asegúrate de usar una **contraseña de aplicación**, no tu contraseña normal
3. Regenera la contraseña de aplicación si es necesario

### Error: "Connection timeout" o "ECONNREFUSED"

**Causas:**
- Servidor SMTP incorrecto
- Puerto incorrecto
- Firewall bloqueando la conexión

**Solución:**
1. Verifica `SMTP_HOST` y `SMTP_PORT`
2. Para Gmail: `smtp.gmail.com:587`
3. Verifica tu conexión a internet
4. Si usas Docker, verifica que el contenedor tenga acceso a internet

### Error: "Need STARTTLS"

**Causas:**
- Falta configuración TLS

**Solución:**
- El código ya tiene `secure: false` para puerto 587 (usa STARTTLS automáticamente)
- Verifica que el puerto sea correcto (587 para STARTTLS, 465 para SSL)

### Correo llega a spam

**Causas:**
- Gmail marca correos automáticos como spam
- Falta configuración SPF/DKIM (solo importante en producción)

**Solución (desarrollo):**
- Revisa la carpeta de spam
- Marca el correo como "No es spam"

**Solución (producción):**
- Usa SendGrid, SES u otro proveedor profesional
- Configura SPF y DKIM en tu dominio

---

## 📋 Checklist de Configuración

- [ ] Variables de entorno configuradas en `.env`
- [ ] Gmail: Verificación en 2 pasos activada
- [ ] Gmail: Contraseña de aplicación generada
- [ ] Backend reiniciado después de cambiar `.env`
- [ ] Endpoint de verificación devuelve `configuracionValida: true`
- [ ] Correo de prueba enviado exitosamente
- [ ] Correo recibido en la bandeja de entrada (o spam)

---

## 🎯 Resultado Esperado (Entrega 1)

### ✅ Configuración del Servicio de Correo

**Estado:** ✅ **COMPLETADO**

- [x] Servicio SMTP configurado
- [x] Variables de entorno definidas
- [x] Integración con Nodemailer
- [x] Soporte para múltiples proveedores (Gmail, SendGrid, SES, etc.)

### ✅ Prueba de Envío de Correo

**Estado:** ✅ **COMPLETADO**

- [x] Endpoint `POST /api/notificaciones/enviar-prueba` funcionando
- [x] Correo de prueba con diseño HTML profesional
- [x] Verificación de configuración SMTP
- [x] Manejo de errores

---

## 📚 Documentación Adicional

- `backend/NOTIFICACIONES.md` - Documentación completa del sistema de notificaciones
- `ANALISIS_MAIL_MODULE.md` - Análisis del MailModule (no en uso)
- `REVISION_COMPLETA_PROYECTO.md` - Revisión completa del proyecto

---

## 🚀 Próximos Pasos

Una vez que tengas el correo de prueba funcionando:

1. **Entrega 2:** Gestión completa de docentes (ya implementada)
2. **Entrega 3:** Detección automática de faltas y envío de notificaciones (ya implementada)

---

**¡Listo! Ya puedes enviar correos de prueba desde tu sistema.** 🎉

