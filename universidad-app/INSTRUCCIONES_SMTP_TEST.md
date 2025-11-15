# 📧 Instrucciones para Llenar el Formulario SMTP Test (GMass)

## 🎯 Configuración para Gmail

### **1. Servidor SMTP (SMTP Server)**
```
smtp.gmail.com
```
**Instrucción:** Escribe exactamente `smtp.gmail.com` (sin espacios ni caracteres adicionales)

---

### **2. Puerto (Port)**
```
587
```
**Instrucción:** 
- Borra el `25` que viene por defecto
- Escribe `587` (para STARTTLS)
- **Alternativa:** También puedes usar `465` (para SSL), pero `587` es la recomendada

**Puertos comunes de Gmail:**
- `587` - STARTTLS (Recomendado) ✅
- `465` - SSL/TLS
- `25` - No recomendado para Gmail

---

### **3. Seguridad (Security)**
```
TLS
```
**Instrucción:**
- Si el dropdown tiene opciones como "Auto", "TLS", "SSL", "None"
- Selecciona **`TLS`** o **`STARTTLS`**
- Si solo tiene "Auto", déjalo en "Auto" (funcionará bien)

---

### **4. Nombre de usuario (Username)**
```
anyo1515@gmail.com
```
**Instrucción:** 
- Escribe tu email completo de Gmail
- **IMPORTANTE:** Usa el mismo email que usaste para generar la contraseña de aplicación

---

### **5. Contraseña (Password)**
```
kcfs phvy mtfk fstb
```
**Instrucción:**
- Escribe la contraseña de aplicación que acabas de generar
- Puedes escribirla con o sin espacios, ambos funcionan:
  - Con espacios: `kcfs phvy mtfk fstb`
  - Sin espacios: `kcfsphvymtfkfstb`
- **IMPORTANTE:** Esta NO es tu contraseña normal de Gmail, es la contraseña de aplicación de 16 caracteres

---

### **6. De la dirección de correo electrónico (From email address)**
```
anyo1515@gmail.com
```
**Instrucción:**
- Escribe tu email completo de Gmail
- Debe ser el mismo que el "Nombre de usuario"
- Este será el remitente del correo de prueba

---

### **7. A la dirección de correo electrónico (To email address)**
```
anyo1515@gmail.com
```
**Instrucción:**
- Escribe el email donde quieres recibir el correo de prueba
- Puedes usar tu propio email (`anyo1515@gmail.com`) para probar
- O cualquier otro email válido donde quieras recibir el correo

---

## ✅ Resumen Rápido

| Campo | Valor |
|-------|-------|
| **Servidor SMTP** | `smtp.gmail.com` |
| **Puerto** | `587` |
| **Seguridad** | `TLS` o `STARTTLS` |
| **Nombre de usuario** | `anyo1515@gmail.com` |
| **Contraseña** | `kcfs phvy mtfk fstb` |
| **De (From)** | `anyo1515@gmail.com` |
| **A (To)** | `anyo1515@gmail.com` (o el que quieras) |

---

## 🔄 Paso a Paso Visual

1. **Servidor SMTP:** `smtp.gmail.com`
2. **Puerto:** Borra el `25`, escribe `587`
3. **Seguridad:** Selecciona `TLS` en el dropdown
4. **Nombre de usuario:** `anyo1515@gmail.com`
5. **Contraseña:** `kcfs phvy mtfk fstb` (puedes quitar los espacios)
6. **De:** `anyo1515@gmail.com`
7. **A:** `anyo1515@gmail.com` (o tu email de prueba)
8. **Clic en "Pruébalo" (Test it)**

---

## 🎯 Resultado Esperado

Si todo está correcto, deberías ver:
- ✅ **Conexión exitosa** al servidor SMTP
- ✅ **Autenticación exitosa**
- ✅ **Correo enviado correctamente**
- ✅ **Confirmación de envío**

---

## ❌ Posibles Errores y Soluciones

### Error: "Invalid login" o "Username and Password not accepted"
**Causa:** Contraseña incorrecta o no estás usando contraseña de aplicación

**Solución:**
1. Verifica que estés usando la **contraseña de aplicación** (16 caracteres)
2. NO uses tu contraseña normal de Gmail
3. Regenera una nueva contraseña de aplicación si es necesario

### Error: "Connection timeout"
**Causa:** Puerto o servidor incorrecto

**Solución:**
1. Verifica que el servidor sea `smtp.gmail.com` (sin espacios)
2. Verifica que el puerto sea `587`
3. Verifica tu conexión a internet

### Error: "SSL/TLS required"
**Causa:** Seguridad incorrecta

**Solución:**
1. Cambia "Seguridad" a `TLS` o `STARTTLS`
2. Asegúrate de usar el puerto `587` (no `25`)

---

## 📝 Nota Importante

Después de probar exitosamente en el formulario SMTP Test, **actualiza también tu archivo `.env`** del backend con la misma contraseña:

```env
SMTP_PASS=kcfs phvy mtfk fstb
```

Luego puedes ejecutar:
```powershell
cd backend
npm run enviar:correo-prueba anyo1515@gmail.com
```

---

¡Todo listo! Ahora puedes probar tu configuración SMTP. 🚀

