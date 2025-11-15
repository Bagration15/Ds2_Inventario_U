# 📧 Validación de Emails Únicos

## 🎯 Descripción

El sistema valida que ningún email se pueda registrar dos veces, verificando en todas las colecciones (estudiantes, docentes, administradores) antes de permitir el registro.

## 🔍 Dónde se Valida

### 1. **Creación de Usuarios (POST /usuarios)**
- **Servicio:** `UsuariosService.createUser()`
- **Método:** `validateEmailUnique()`
- **Verifica en:** estudiantes, docentes, administradores

### 2. **Registro Público (POST /auth/register)**
- **Servicio:** `AuthService.register()`
- **Método:** `validateEmailUnique()`
- **Verifica en:** estudiantes, docentes, administradores

## ✅ Comportamiento

### Email Duplicado
**Respuesta:**
```json
{
  "statusCode": 409,
  "message": "El email ejemplo@universidad.edu ya está registrado en el sistema como docente. Por favor, use otro email.",
  "error": "Conflict"
}
```

### Email Válido
**Respuesta:** Usuario creado exitosamente

## 🧪 Pruebas

### Probar validación:
```bash
npm run test:email
```

### Ejemplo de uso:
```bash
# Intentar crear usuario con email existente
POST /usuarios
{
  "email": "admin@universidad.edu",  // Ya existe
  ...
}

# Respuesta: Error 409 Conflict
```

## 📍 Archivos Involucrados

- `backend/src/usuarios/usuarios.service.ts` - Validación en creación de usuarios
- `backend/src/auth/auth.service.ts` - Validación en registro público
- `frontend/src/pages/CrearUsuarioPage.tsx` - Muestra mensaje de error al usuario

## 🔒 Seguridad

- ✅ Validación en backend (no se puede omitir desde el frontend)
- ✅ Verifica en todas las colecciones simultáneamente
- ✅ Mensaje de error descriptivo que indica en qué rol está registrado
- ✅ Frontend muestra mensaje claro al usuario

