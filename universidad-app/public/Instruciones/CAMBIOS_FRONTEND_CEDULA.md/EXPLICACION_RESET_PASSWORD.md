# 📚 Explicación: Cómo funciona el comando de Resetear Contraseña

## 🎯 Ubicación del Comando

El comando se ejecutó desde la **terminal integrada de Cursor/VS Code** en la siguiente ruta:

```
C:\Users\JOHANR\OneDrive\Documents\Ds2_Inventario_U\universidad-app\universidad-app
```

**Comando ejecutado:**
```powershell
cd backend; npm run reset:password jaider@correo.co docente123
```

---

## 📖 Explicación Paso a Paso

### 1. **Estructura del Comando**

```powershell
cd backend; npm run reset:password jaider@correo.co docente123
```

**Desglose:**
- `cd backend` → Cambia al directorio `backend`
- `;` → Separador de comandos en PowerShell (permite ejecutar múltiples comandos en una línea)
- `npm run reset:password` → Ejecuta el script definido en `package.json`
- `jaider@correo.co` → **Primer argumento**: Email del docente
- `docente123` → **Segundo argumento**: Nueva contraseña

---

### 2. **¿Qué hace `npm run reset:password`?**

Cuando ejecutas `npm run reset:password`, npm busca en el archivo `package.json` la definición del script:

**Archivo: `backend/package.json` (línea 20)**
```json
"reset:password": "ts-node --project tsconfig.json src/scripts/reset-password-docente.ts"
```

**Explicación:**
- `ts-node` → Ejecuta archivos TypeScript directamente sin compilar
- `--project tsconfig.json` → Usa la configuración de TypeScript del proyecto
- `src/scripts/reset-password-docente.ts` → Archivo TypeScript que contiene la lógica

---

### 3. **¿Cómo funciona el Script TypeScript?**

**Archivo: `backend/src/scripts/reset-password-docente.ts`**

#### **Paso 1: Importar Dependencias**
```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DocentesService } from '../docentes/docentes.service';
import * as bcrypt from 'bcryptjs';
```

**¿Qué hace?**
- `NestFactory` → Crea una instancia de la aplicación NestJS (sin servidor HTTP)
- `AppModule` → Módulo principal que contiene toda la configuración
- `DocentesService` → Servicio que maneja las operaciones con docentes
- `bcrypt` → Librería para hashear contraseñas de forma segura

---

#### **Paso 2: Obtener Argumentos de la Línea de Comandos**
```typescript
const args = process.argv.slice(2);
const email = args[0];        // "jaider@correo.co"
const nuevaPassword = args[1] || 'docente123';  // "docente123"
```

**¿Qué es `process.argv`?**
- `process.argv` → Array que contiene los argumentos de la línea de comandos
- `process.argv[0]` → Ruta de Node.js
- `process.argv[1]` → Ruta del script que se ejecuta
- `process.argv[2]` → **Primer argumento** (email)
- `process.argv[3]` → **Segundo argumento** (contraseña)

**Ejemplo:**
```javascript
// Si ejecutas: npm run reset:password jaider@correo.co docente123
process.argv = [
  'C:\\Program Files\\nodejs\\node.exe',  // [0]
  'C:\\ruta\\al\\script.ts',              // [1]
  'jaider@correo.co',                     // [2] ← Primer argumento
  'docente123'                            // [3] ← Segundo argumento
]

// Con slice(2) obtienes:
args = ['jaider@correo.co', 'docente123']
```

---

#### **Paso 3: Crear Contexto de la Aplicación NestJS**
```typescript
const app = await NestFactory.createApplicationContext(AppModule);
const docentesService = app.get(DocentesService);
```

**¿Qué hace?**
- `createApplicationContext()` → Crea una instancia de NestJS **sin servidor HTTP**
- Esto es útil para scripts que no necesitan escuchar peticiones HTTP
- `app.get(DocentesService)` → Obtiene una instancia del servicio usando **inyección de dependencias**

**¿Por qué usar ApplicationContext?**
- Más rápido que iniciar un servidor completo
- Útil para scripts de mantenimiento, seeds, migraciones, etc.
- Acceso a todos los servicios y módulos de NestJS

---

#### **Paso 4: Buscar el Docente por Email**
```typescript
const docente = await docentesService.findByEmail(email);
```

**¿Qué hace?**
- Busca en la base de datos MongoDB un documento con ese email
- Retorna el documento completo (incluyendo la contraseña hasheada)

**Código del servicio (DocentesService):**
```typescript
async findByEmail(email: string): Promise<DocenteDocument | null> {
  return this.docenteModel.findOne({ email }).select('+password').exec();
}
```

**Explicación:**
- `findOne({ email })` → Busca un documento con ese email
- `.select('+password')` → **Incluye** el campo password (normalmente está excluido por seguridad)
- `.exec()` → Ejecuta la consulta y retorna una Promise

---

#### **Paso 5: Hashear la Nueva Contraseña**
```typescript
const hashedPassword = await bcrypt.hash(nuevaPassword, 10);
```

**¿Qué es "hashear"?**
- **Hash** → Función matemática que convierte texto en una cadena de caracteres única
- **Características:**
  - Es **irreversible** (no puedes obtener la contraseña original del hash)
  - Es **determinística** (la misma contraseña siempre produce el mismo hash)
  - Es **segura** (cambios pequeños en la entrada producen hashes completamente diferentes)

**Ejemplo:**
```javascript
bcrypt.hash('docente123', 10)
// Resultado: "$2a$10$ZL.sYidGuhitYSExgziMMeMfA3CqB8TBqfx1gsnHJiDA76dlloWinG"
```

**¿Qué es el número 10?**
- Es el **"salt rounds"** (número de iteraciones)
- Más alto = más seguro pero más lento
- 10 es un buen balance entre seguridad y velocidad

---

#### **Paso 6: Actualizar la Contraseña en la Base de Datos**
```typescript
const docenteModel = (docentesService as any).docenteModel;
await docenteModel.updateOne(
  { _id: docente._id },
  { $set: { password: hashedPassword, activo: true } }
);
```

**¿Qué hace?**
- `docenteModel` → Modelo de Mongoose (acceso directo a la base de datos)
- `updateOne()` → Actualiza un documento en MongoDB
- `{ _id: docente._id }` → **Filtro**: busca el documento con ese ID
- `{ $set: { password: hashedPassword, activo: true } }` → **Actualización**: establece la nueva contraseña y activa la cuenta

**Operador `$set` de MongoDB:**
- Reemplaza o establece el valor de un campo
- Si el campo no existe, lo crea
- Si el campo existe, lo actualiza

---

## 🔄 Flujo Completo del Proceso

```
1. Usuario ejecuta: npm run reset:password jaider@correo.co docente123
   ↓
2. npm busca el script en package.json
   ↓
3. ts-node ejecuta el archivo TypeScript
   ↓
4. El script crea un contexto de NestJS
   ↓
5. Obtiene los argumentos (email y contraseña)
   ↓
6. Busca el docente en la base de datos
   ↓
7. Hashea la nueva contraseña con bcrypt
   ↓
8. Actualiza el documento en MongoDB
   ↓
9. Muestra mensaje de éxito
   ↓
10. Cierra la conexión
```

---

## 🗄️ ¿Cómo se Almacena en MongoDB?

**Antes del reset:**
```json
{
  "_id": ObjectId("69152c1a5427bb6a23a6126b"),
  "nombre": "jaider",
  "email": "jaider@correo.co",
  "password": "$2a$10$P2qah0FcseHsKPDgZyYil0n4J//rCzNlcCRtvic3.QcazLyIUZxwS",  // Hash antiguo
  "activo": true
}
```

**Después del reset:**
```json
{
  "_id": ObjectId("69152c1a5427bb6a23a6126b"),
  "nombre": "jaider",
  "email": "jaider@correo.co",
  "password": "$2a$10$ZL.sYidGuhitYSExgziMMeMfA3CqB8TBqfx1gsnHJiDA76dlloWinG",  // Hash nuevo
  "activo": true
}
```

**Nota importante:**
- La contraseña **NUNCA** se almacena en texto plano
- Siempre se almacena el **hash** (cadena de caracteres)
- Cuando el usuario intenta iniciar sesión, se compara el hash

---

## 🔐 ¿Cómo Funciona la Verificación de Contraseña?

Cuando un usuario intenta iniciar sesión:

```typescript
// 1. Usuario ingresa: "docente123"
// 2. Sistema busca el docente y obtiene el hash almacenado
const docente = await docentesService.findByEmail('jaider@correo.co');

// 3. Compara la contraseña ingresada con el hash
const passwordMatch = await bcrypt.compare('docente123', docente.password);
// bcrypt.compare() → Hashea "docente123" y compara con el hash almacenado

if (passwordMatch) {
  // ✅ Contraseña correcta
} else {
  // ❌ Contraseña incorrecta
}
```

**¿Por qué funciona así?**
- `bcrypt.compare()` hashea la contraseña ingresada
- Compara el hash resultante con el hash almacenado
- Si coinciden → contraseña correcta
- Si no coinciden → contraseña incorrecta

---

## 🎓 Conceptos Clave Aprendidos

### 1. **Scripts de npm**
- Los scripts en `package.json` permiten ejecutar comandos complejos de forma simple
- Sintaxis: `npm run <nombre-del-script>`

### 2. **Argumentos de Línea de Comandos**
- `process.argv` contiene los argumentos pasados al script
- `process.argv.slice(2)` obtiene solo los argumentos (sin la ruta de node y del script)

### 3. **ApplicationContext de NestJS**
- Permite usar servicios de NestJS sin iniciar un servidor HTTP
- Útil para scripts, seeds, migraciones, etc.

### 4. **Hashing de Contraseñas**
- Las contraseñas **NUNCA** se almacenan en texto plano
- Se usa `bcrypt` para generar hashes seguros
- El hash es irreversible pero verificable

### 5. **Operaciones de MongoDB**
- `findOne()` → Busca un documento
- `updateOne()` → Actualiza un documento
- `$set` → Operador para establecer/actualizar campos

---

## 📝 Ejercicios Prácticos

### Ejercicio 1: Ver todos los docentes disponibles
```powershell
cd backend
npm run reset:password
```
(Sin argumentos, muestra la lista de docentes)

### Ejercicio 2: Resetear contraseña de otro docente
```powershell
cd backend
npm run reset:password julian@correo.edu.com nuevaPassword123
```

### Ejercicio 3: Crear tu propio script
Crea un script similar para resetear contraseñas de administradores o estudiantes.

---

## 🔍 Preguntas Frecuentes

### ¿Por qué no puedo ver la contraseña original?
- Por seguridad, las contraseñas se hashean
- El hash es irreversible
- Si olvidas la contraseña, debes resetearla (como hicimos)

### ¿Puedo usar este script en producción?
- Sí, pero con precaución
- Asegúrate de que solo administradores puedan ejecutarlo
- Considera agregar logs de auditoría

### ¿Qué pasa si el docente no existe?
- El script mostrará un mensaje de error
- No se modificará nada en la base de datos

---

## 🚀 Siguiente Paso

Ahora que entiendes cómo funciona, puedes:
1. Modificar el script para agregar más funcionalidades
2. Crear scripts similares para otras entidades (estudiantes, administradores)
3. Agregar validaciones adicionales
4. Implementar logs de auditoría

---

**¡Felicidades! 🎉 Ahora entiendes cómo funciona el sistema de reseteo de contraseñas.**

