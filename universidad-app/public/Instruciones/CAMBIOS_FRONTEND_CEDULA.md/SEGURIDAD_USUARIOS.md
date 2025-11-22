# 🔐 Seguridad del Módulo de Usuarios

## 🛡️ Restricciones de Acceso

### Crear Usuarios (POST /usuarios)

**Solo administradores pueden crear usuarios.**

#### Requisitos:
1. ✅ Autenticación JWT válida
2. ✅ Rol: `administrador`

#### Ejemplo de uso:

**1. Login como administrador:**
```bash
POST http://localhost:3000/auth/login
{
  "email": "admin@universidad.edu",
  "password": "admin123"
}
```

**2. Crear usuario con token de administrador:**
```bash
POST http://localhost:3000/usuarios
Authorization: Bearer <token_de_administrador>
{
  "nombre": "Nuevo Usuario",
  "email": "nuevo@universidad.edu",
  "password": "password123",
  "role": "docente",
  "departamento": "Sistemas"
}
```

#### Respuestas:

**✅ Éxito (Administrador):**
```json
{
  "nombre": "Nuevo Usuario",
  "email": "nuevo@universidad.edu",
  "role": "docente",
  ...
}
```

**❌ Error 403 (Docente o Estudiante):**
```json
{
  "statusCode": 403,
  "message": "Solo los usuarios con rol: administrador pueden realizar esta acción",
  "error": "Forbidden"
}
```

**❌ Error 401 (Sin autenticación):**
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

## 📋 Otros Endpoints

### Listar Usuarios (GET /usuarios)
- ✅ Requiere autenticación JWT
- ✅ Cualquier rol autenticado puede listar

### Buscar Usuario (GET /usuarios/buscar/:email)
- ✅ Requiere autenticación JWT
- ✅ Cualquier rol autenticado puede buscar

## 🔑 Roles Disponibles

- **administrador** - Puede crear usuarios
- **docente** - Puede listar y buscar usuarios (no puede crear)
- **estudiante** - Puede listar y buscar usuarios (no puede crear)

## 🧪 Pruebas

### Probar restricción de roles:
```bash
npm run test:roles
```

### Crear usuario de prueba (solo administradores):
```bash
# 1. Login como administrador
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@universidad.edu","password":"admin123"}'

# 2. Usar el token para crear usuario
curl -X POST http://localhost:3000/usuarios \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test User",
    "email": "test@universidad.edu",
    "password": "test123",
    "role": "docente",
    "departamento": "Sistemas"
  }'
```

## 📍 Archivos de Seguridad

- **Guard de Roles:** `backend/src/common/guards/roles.guard.ts`
- **Decorador de Roles:** `backend/src/common/decorators/roles.decorator.ts`
- **Controlador:** `backend/src/usuarios/usuarios.controller.ts`

