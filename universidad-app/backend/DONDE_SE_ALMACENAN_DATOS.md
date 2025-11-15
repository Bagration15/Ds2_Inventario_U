# 📍 Dónde se Almacenan los Registros

## 🗄️ Base de Datos

**Nombre:** `registro-universidad`  
**Tipo:** MongoDB Atlas (Cloud)  
**Cluster:** `cluster0.uux2ndk.mongodb.net`

### URI de Conexión:
```
mongodb+srv://Proyecto_DS_II:5tGOjQkDhH67sf9t@cluster0.uux2ndk.mongodb.net/registro-universidad
```

## 📦 Colecciones (Dónde se Guardan los Usuarios)

Cuando creas un usuario, se almacena en la colección correspondiente según su **rol**:

### 1. **Estudiantes** → Colección `estudiantes`
- **Ubicación:** `registro-universidad.estudiantes`
- **Cuando se crea:** Usuario con `role: "estudiante"`
- **Campos requeridos:** matricula, carrera, semestre
- **Ejemplo:**
```json
{
  "_id": "...",
  "nombre": "María García",
  "email": "maria@universidad.edu",
  "matricula": "2024001",
  "carrera": "Ingeniería en Sistemas",
  "semestre": 5,
  "activo": true
}
```

### 2. **Docentes** → Colección `docentes`
- **Ubicación:** `registro-universidad.docentes`
- **Cuando se crea:** Usuario con `role: "docente"`
- **Campos requeridos:** departamento
- **Ejemplo:**
```json
{
  "_id": "...",
  "nombre": "Profesor Juan",
  "email": "juan@universidad.edu",
  "password": "$2a$10$...", // hasheado
  "departamento": "Sistemas",
  "role": "docente",
  "activo": true
}
```

### 3. **Administradores** → Colección `administradores`
- **Ubicación:** `registro-universidad.administradores`
- **Cuando se crea:** Usuario con `role: "administrador"`
- **Ejemplo:**
```json
{
  "_id": "...",
  "nombre": "Admin Principal",
  "email": "admin@universidad.edu",
  "password": "$2a$10$...", // hasheado
  "role": "administrador",
  "cargo": "Director General",
  "activo": true
}
```

## 🔄 Flujo de Almacenamiento

```
Usuario crea cuenta
    ↓
POST /usuarios (solo administradores)
    ↓
UsuariosService.createUser()
    ↓
validateEmailUnique() → Verifica en las 3 colecciones
    ↓
Según el rol seleccionado:
    ├─ role: "estudiante" → estudiantesService.create() → registro-universidad.estudiantes
    ├─ role: "docente" → docentesService.create() → registro-universidad.docentes
    └─ role: "administrador" → administradoresService.create() → registro-universidad.administradores
```

## 📊 Otras Colecciones en la Base de Datos

- `cursos` - Cursos del sistema
- `horarios` - Horarios de clases
- `asistencias` - Registros de asistencia
- `incidencias` - Incidencias (si aplica)

## 🔍 Cómo Verificar los Registros

### 1. **MongoDB Compass**
- Conecta a: `mongodb+srv://Proyecto_DS_II:5tGOjQkDhH67sf9t@cluster0.uux2ndk.mongodb.net/registro-universidad`
- Navega a la colección correspondiente según el rol

### 2. **Script de Verificación**
```bash
npm run test:db
```

### 3. **API Endpoints**
```bash
GET /usuarios?role=estudiante  # Ver estudiantes
GET /usuarios?role=docente     # Ver docentes
GET /usuarios?role=administrador # Ver administradores
```

## ✅ Resumen

- **Base de datos:** `registro-universidad` (MongoDB Atlas)
- **Colecciones de usuarios:**
  - `estudiantes` - Para usuarios con rol estudiante
  - `docentes` - Para usuarios con rol docente
  - `administradores` - Para usuarios con rol administrador
- **Validación:** El email debe ser único en TODAS las colecciones
- **Ubicación:** Cloud (MongoDB Atlas)

