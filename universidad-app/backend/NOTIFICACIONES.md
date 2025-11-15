# 📧 Sistema de Notificaciones por Email

## 🎯 Descripción

El sistema de notificaciones envía correos electrónicos automáticos cuando:
- Un docente **falta** a su clase programada
- Un docente **no registra** la asistencia de su clase

Las notificaciones se envían tanto al docente como a los administradores del sistema.

## ⚙️ Configuración

### Variables de Entorno

Agregue las siguientes variables a su archivo `.env` en el backend:

```env
# Configuración SMTP para envío de emails
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-contraseña-de-aplicacion
SMTP_FROM=noreply@universidad.edu
```

### Configuración para Gmail

1. **Habilitar verificación en 2 pasos** en tu cuenta de Gmail
2. **Generar una contraseña de aplicación**:
   - Ve a: https://myaccount.google.com/apppasswords
   - Selecciona "Correo" y "Otro (nombre personalizado)"
   - Ingresa "Universidad App" y genera la contraseña
   - Usa esta contraseña en `SMTP_PASS`

### Configuración para otros proveedores SMTP

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
```

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=tu-api-key-de-sendgrid
```

**Mailgun:**
```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=postmaster@tu-dominio.mailgun.org
SMTP_PASS=tu-password-de-mailgun
```

## 🔄 Tareas Programadas

El sistema ejecuta automáticamente dos tareas:

### 1. Verificación de Faltas y Asistencias No Registradas
- **Horario:** Todos los días a las 8:00 PM
- **Función:** Verifica las clases del día que ya terminaron y no tienen registro de asistencia
- **Acción:** Envía notificaciones a docentes y administradores

### 2. Verificación Temprana de Faltas
- **Horario:** Todos los días a las 9:00 AM
- **Función:** Detecta clases que deberían haber comenzado pero no tienen registro
- **Acción:** Registra advertencias en los logs (no envía notificaciones aún)

## 📡 Endpoints API

### Verificar Configuración de Email
```
GET /notificaciones/verificar-configuracion
Authorization: Bearer <token_administrador>
```

**Respuesta:**
```json
{
  "configuracionValida": true,
  "mensaje": "Configuración de email válida"
}
```

### Enviar Email de Prueba
```
POST /notificaciones/enviar-prueba
Authorization: Bearer <token_administrador>
Content-Type: application/json

{
  "email": "docente@universidad.edu"
}
```

### Ejecutar Verificación Manual
```
POST /notificaciones/verificar-faltas-manual
Authorization: Bearer <token_administrador>
```

## 🔍 Cómo Funciona

1. **Detección de Faltas:**
   - El sistema consulta los horarios activos para el día actual
   - Compara con los registros de asistencia existentes
   - Si una clase ya terminó y no hay registro, se considera "sin registro"
   - Si una clase debería haber comenzado pero no hay registro, se considera "falta"

2. **Envío de Notificaciones:**
   - Se envía un email al docente afectado
   - Se envía un email a todos los administradores activos
   - Los emails incluyen información detallada: nombre del docente, curso, fecha, motivo

3. **Formato de Emails:**
   - Emails HTML con diseño profesional
   - Información clara y estructurada
   - Diferentes estilos para docentes (rojo) y administradores (naranja)

## 🧪 Pruebas

### Probar la configuración:
```bash
# Desde el backend
curl -X GET http://localhost:3000/notificaciones/verificar-configuracion \
  -H "Authorization: Bearer <token>"
```

### Enviar email de prueba:
```bash
curl -X POST http://localhost:3000/notificaciones/enviar-prueba \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"email": "tu-email@ejemplo.com"}'
```

### Ejecutar verificación manual:
```bash
curl -X POST http://localhost:3000/notificaciones/verificar-faltas-manual \
  -H "Authorization: Bearer <token>"
```

## ⚠️ Notas Importantes

1. **Seguridad:** Nunca commitee el archivo `.env` con credenciales reales
2. **Límites de Gmail:** Gmail tiene límites de envío (500 emails/día para cuentas gratuitas)
3. **Logs:** Todas las operaciones se registran en los logs del servidor
4. **Errores:** Si hay un error al enviar un email, se registra pero no detiene el proceso

## 🔧 Solución de Problemas

### Error: "Invalid login"
- Verifica que `SMTP_USER` y `SMTP_PASS` sean correctos
- Para Gmail, asegúrate de usar una contraseña de aplicación, no tu contraseña normal

### Error: "Connection timeout"
- Verifica que `SMTP_HOST` y `SMTP_PORT` sean correctos
- Verifica tu conexión a internet
- Algunos proveedores requieren conexiones seguras (SSL/TLS)

### No se envían emails
- Verifica los logs del servidor para ver errores específicos
- Usa el endpoint de verificación de configuración
- Prueba enviar un email de prueba manualmente

