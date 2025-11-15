# 📋 Módulo de Usuarios Unificado

## 🎯 Descripción

Este módulo permite crear usuarios que se almacenan automáticamente en las colecciones correspondientes según su rol en la base de datos `registro-universidad`.

## 🗄️ Estructura de la Base de Datos

**Base de Datos:** `registro-universidad`

**Colecciones:**
- `estudiantes` - Usuarios con rol "estudiante"
- `docentes` - Usuarios con rol "docente"  
- `administradores` - Usuarios con rol "administrador"

## 📡 Endpoints API

### Crear Usuario
```
POST /usuarios
```

**Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@universidad.edu",
  "password": "password123",
  "role": "docente",
  "departamento": "Sistemas",
  "especialidad": "Desarrollo",
  "telefono": "1234567890"
}
```

**Roles disponibles:**
- `estudiante` - Requiere: `matricula`, `carrera`, `semestre`
- `docente` - Requiere: `departamento`
- `administrador` - Opcional: `cargo`

### Listar Usuarios por Rol
```
GET /usuarios?role=docente
GET /usuarios?role=estudiante
GET /usuarios?role=administrador
```

### Buscar Usuario por Email
```
GET /usuarios/buscar/:email
```

## 🔐 Autenticación

El sistema de autenticación ahora soporta múltiples roles:
- **Docentes** - Pueden iniciar sesión
- **Administradores** - Pueden iniciar sesión
- **Estudiantes** - (No tienen contraseña por defecto, solo se almacenan)

## 📝 Ejemplos de Uso

### Crear un Estudiante
```json
POST /usuarios
{
  "nombre": "María García",
  "email": "maria@universidad.edu",
  "password": "estudiante123",
  "role": "estudiante",
  "matricula": "2024001",
  "carrera": "Ingeniería en Sistemas",
  "semestre": 5,
  "telefono": "1122334455"
}
```

### Crear un Docente
```json
POST /usuarios
{
  "nombre": "Profesor Juan",
  "email": "juan@universidad.edu",
  "password": "docente123",
  "role": "docente",
  "departamento": "Sistemas",
  "especialidad": "Desarrollo de Software",
  "telefono": "0987654321"
}
```

### Crear un Administrador
```json
POST /usuarios
{
  "nombre": "Admin Principal",
  "email": "admin@universidad.edu",
  "password": "admin123",
  "role": "administrador",
  "cargo": "Director General",
  "telefono": "1234567890"
}
```

## 🚀 Scripts Disponibles

### Crear usuarios de prueba
```bash
npm run seed:usuarios
```

Este script crea 3 usuarios de ejemplo (uno de cada rol) en la base de datos.

## ✅ Validaciones

- El email debe ser único en todo el sistema (verifica en las 3 colecciones)
- Los campos requeridos según el rol deben estar presentes
- La contraseña se hashea automáticamente con bcrypt
- Los timestamps (createdAt, updatedAt) se agregan automáticamente

## 📍 Ubicación de Archivos

- **Servicio:** `backend/src/usuarios/usuarios.service.ts`
- **Controlador:** `backend/src/usuarios/usuarios.controller.ts`
- **Módulo:** `backend/src/usuarios/usuarios.module.ts`
- **Schemas:**
  - `backend/src/estudiantes/schemas/estudiante.schema.ts`
  - `backend/src/docentes/schemas/docente.schema.ts`
  - `backend/src/administradores/schemas/administrador.schema.ts`

