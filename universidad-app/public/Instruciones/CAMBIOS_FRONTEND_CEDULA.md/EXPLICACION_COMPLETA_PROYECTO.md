# 📚 EXPLICACIÓN COMPLETA DEL PROYECTO - SISTEMA UNIVERSITARIO

## 🎯 1. ¿QUÉ ES ESTE PROYECTO?

Este es un **Sistema de Gestión Universitaria** diseñado para administrar:
- **Docentes**: Profesores de la universidad
- **Estudiantes**: Alumnos matriculados
- **Administradores**: Personal administrativo
- **Cursos**: Asignaturas y materias
- **Horarios**: Planificación de clases
- **Asistencia**: Control de asistencia de estudiantes
- **Notificaciones**: Sistema de comunicación por email

### Propósito Principal
Gestionar de forma integral la información académica de una universidad, incluyendo usuarios, cursos, horarios y comunicaciones.

---

## 🏗️ 2. ARQUITECTURA GENERAL

El proyecto utiliza una **arquitectura de cliente-servidor** moderna:

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│                 │         │                  │         │                 │
│   FRONTEND      │  HTTP   │    BACKEND       │   API   │   BASE DE       │
│   (React)       │◄────────┤   (NestJS)       │◄────────┤   DATOS         │
│   Puerto: 80    │         │   Puerto: 3000   │         │   (MongoDB)     │
│                 │         │                  │         │   Puerto: 27017 │
└─────────────────┘         └──────────────────┘         └─────────────────┘
       │                              │                            │
       │                              │                            │
       └──────────────────────────────┴────────────────────────────┘
                              DOCKER
```

### Tecnologías Principales:
- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: NestJS (framework Node.js) + TypeScript
- **Base de Datos**: MongoDB (NoSQL)
- **Containerización**: Docker + Docker Compose
- **Autenticación**: JWT (JSON Web Tokens)
- **Validación**: class-validator, class-transformer

---

## 📂 3. ESTRUCTURA DEL PROYECTO

```
universidad-app/
│
├── 📁 frontend/           # Aplicación web (React)
│   ├── src/
│   │   ├── components/    # Componentes reutilizables
│   │   ├── pages/         # Páginas completas
│   │   ├── contexts/      # Manejo de estado global (React Context)
│   │   ├── services/      # Servicios para comunicarse con API
│   │   ├── App.tsx        # Componente principal
│   │   └── main.tsx       # Punto de entrada
│   ├── package.json       # Dependencias del frontend
│   └── Dockerfile         # Configuración Docker
│
├── 📁 backend/            # API REST (NestJS)
│   ├── src/
│   │   ├── main.ts        # Punto de entrada del servidor
│   │   ├── app.module.ts  # Módulo raíz
│   │   ├── auth/          # Autenticación y autorización
│   │   ├── docentes/      # Gestión de docentes
│   │   ├── estudiantes/   # Gestión de estudiantes
│   │   ├── cursos/        # Gestión de cursos
│   │   ├── horarios/      # Gestión de horarios
│   │   ├── asistencia/    # Control de asistencia
│   │   ├── administradores/ # Gestión de administradores
│   │   ├── usuarios/      # Gestión de usuarios
│   │   ├── notificaciones/ # Sistema de notificaciones
│   │   ├── mail/          # Servicio de correo electrónico
│   │   ├── common/        # Recursos compartidos (guards, decorators)
│   │   └── scripts/       # Scripts de utilidad
│   ├── package.json       # Dependencias del backend
│   └── Dockerfile         # Configuración Docker
│
├── 📁 docker-compose.yml  # Orquestación de contenedores
├── 📁 iniciar-docker.ps1  # Script para iniciar en Windows
└── 📁 README.md           # Documentación

```

---

## 🎨 4. FRONTEND - REACT (INTERFAZ DE USUARIO)

### 4.1 ¿Qué es React?
React es una **biblioteca de JavaScript** para crear interfaces de usuario interactivas. Utiliza componentes reutilizables.

### 4.2 Estructura del Frontend

#### **A. Punto de Entrada (`main.tsx`)**
```typescript
// Este archivo inicializa la aplicación React
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```
- Crea el "árbol" de React en el navegador
- `<App />` es el componente principal

#### **B. Componente Principal (`App.tsx`)**
Define las **rutas** de la aplicación:
- `/login` → Página de inicio de sesión
- `/` → Dashboard principal
- `/docentes` → Gestión de docentes (solo administradores)
- `/perfil` → Perfil del usuario
- `/crear-usuario` → Crear nuevos usuarios
- `/gestion-usuarios` → Administrar usuarios
- `/historial-notificaciones` → Ver notificaciones enviadas
- `/mis-notificaciones` → Notificaciones del usuario

**Rutas Protegidas:**
- `ProtectedRoute`: Requiere estar autenticado
- `AdminRoute`: Requiere rol de administrador
- `PublicRoute`: Solo para usuarios no autenticados

#### **C. Contexto de Autenticación (`contexts/AuthContext.tsx`)**
Maneja el **estado global** de autenticación:
- **¿Quién está conectado?** (`user`)
- **¿Está cargando?** (`loading`)
- **Funciones:** `login()`, `logout()`
- Guarda el token JWT en `localStorage`

**¿Qué es un Context?**
React Context permite compartir datos entre componentes sin pasar props manualmente. Es como una "caja global" accesible desde cualquier componente.

#### **D. Servicios (`services/`)**
Archivos que se comunican con el backend usando **HTTP requests**:

**`api.ts`**: Configuración base de Axios (cliente HTTP)
- Base URL: `/api`
- Interceptores: Agregan automáticamente el token JWT a las peticiones
- Manejo de errores 401 (no autorizado)

**Ejemplo de servicio (`authService.ts`):**
```typescript
async login(email: string, password: string) {
  const response = await api.post('/auth/login', { email, password });
  return response.data; // Devuelve { access_token, user }
}
```

#### **E. Componentes (`components/`)**
Componentes reutilizables:
- `Login.tsx`: Formulario de inicio de sesión
- `Dashboard.tsx`: Panel principal después de iniciar sesión
- `Layout.tsx`: Diseño común (header, sidebar, footer)

#### **F. Páginas (`pages/`)**
Páginas completas que usan componentes:
- `DocentesPage.tsx`: Lista y gestión de docentes
- `Profile.tsx`: Perfil del usuario actual
- `CrearUsuarioPage.tsx`: Formulario para crear usuarios

### 4.3 Flujo de Datos en el Frontend

```
Usuario escribe en formulario
    ↓
Componente captura el evento (onClick, onSubmit)
    ↓
Llama a un servicio (authService.login())
    ↓
Servicio hace petición HTTP al backend
    ↓
Backend responde con datos
    ↓
Servicio actualiza el Context (AuthContext)
    ↓
Componente se re-renderiza con nuevos datos
```

---

## ⚙️ 5. BACKEND - NESTJS (API REST)

### 5.1 ¿Qué es NestJS?
NestJS es un **framework de Node.js** que estructura el código usando:
- **Módulos** (Modules)
- **Controladores** (Controllers)
- **Servicios** (Services)
- **Pipes** (Transformación y validación)
- **Guards** (Protección de rutas)

### 5.2 Arquitectura de NestJS

#### **A. Punto de Entrada (`main.ts`)**
```typescript
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api'); // Todas las rutas empiezan con /api
  app.useGlobalPipes(new ValidationPipe()); // Valida automáticamente
  app.enableCors(); // Permite peticiones del frontend
  await app.listen(3000); // Escucha en puerto 3000
}
```
Este archivo:
- Crea la aplicación NestJS
- Configura middleware global
- Habilita CORS (permite peticiones desde el frontend)
- Configura Swagger (documentación de API)
- Inicia el servidor

#### **B. Módulo Raíz (`app.module.ts`)**
El **módulo raíz** importa todos los demás módulos:

```typescript
@Module({
  imports: [
    ConfigModule,           // Manejo de variables de entorno
    MongooseModule,         // Conexión a MongoDB
    AuthModule,             // Autenticación
    DocentesModule,         // Gestión de docentes
    EstudiantesModule,      // Gestión de estudiantes
    CursosModule,           // Gestión de cursos
    // ... más módulos
  ],
})
export class AppModule {}
```

**¿Qué es un Módulo?**
Un módulo agrupa funcionalidades relacionadas. Es como una "caja" que contiene:
- Controladores (rutas)
- Servicios (lógica de negocio)
- Otros módulos (dependencias)

### 5.3 Estructura de un Módulo Completo (Ejemplo: Docentes)

Cada módulo sigue el patrón **MVC (Model-View-Controller)** adaptado:

#### **1. Schema (`schemas/docente.schema.ts`) - MODELO**
Define la estructura de datos en MongoDB:

```typescript
@Schema({ timestamps: true, collection: 'docentes' })
export class Docente {
  @Prop({ required: true, unique: true })
  numeroCedula: string;

  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;  // No se muestra por defecto (select: false)

  @Prop({ default: 'docente' })
  role: string;
}
```

**Decoradores:**
- `@Schema()`: Define que es un schema de Mongoose
- `@Prop()`: Define una propiedad del documento
- `required: true`: Campo obligatorio
- `unique: true`: Valor único en la colección
- `select: false`: No se incluye en consultas por defecto (para passwords)

#### **2. DTO (`dto/create-docente.dto.ts`) - VALIDACIÓN**
Define qué datos se esperan en las peticiones HTTP:

```typescript
export class CreateDocenteDto {
  @IsNotEmpty({ message: 'El número de cédula es requerido' })
  @IsString()
  @Matches(/^[0-9]+$/, { message: 'Solo números' })
  numeroCedula: string;

  @IsNotEmpty()
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @MinLength(6, { message: 'Mínimo 6 caracteres' })
  password: string;
}
```

**Decoradores de Validación:**
- `@IsNotEmpty()`: No puede estar vacío
- `@IsEmail()`: Debe ser un email válido
- `@MinLength(6)`: Mínimo 6 caracteres
- `@Matches(/regex/)`: Debe coincidir con expresión regular

**¿Qué es un DTO?**
Data Transfer Object: Objeto que define la estructura y validación de los datos que llegan desde el frontend.

#### **3. Servicio (`docentes.service.ts`) - LÓGICA DE NEGOCIO**
Contiene toda la **lógica de negocio** y operaciones con la base de datos:

```typescript
@Injectable()
export class DocentesService {
  constructor(
    @InjectModel(Docente.name) 
    private docenteModel: Model<DocenteDocument>
  ) {}

  async create(createDocenteDto: CreateDocenteDto) {
    // 1. Verificar si ya existe
    const existing = await this.findByEmail(createDocenteDto.email);
    if (existing) {
      throw new ConflictException('Email ya existe');
    }

    // 2. Hashear la contraseña
    const hashedPassword = await bcrypt.hash(createDocenteDto.password, 10);

    // 3. Crear y guardar
    const docente = new this.docenteModel({
      ...createDocenteDto,
      password: hashedPassword,
    });
    return docente.save();
  }

  async findAll() {
    return this.docenteModel.find().select('-password').exec();
    // select('-password') excluye el campo password
  }

  async findById(id: string) {
    const docente = await this.docenteModel.findById(id);
    if (!docente) {
      throw new NotFoundException('Docente no encontrado');
    }
    return docente;
  }
}
```

**Operaciones comunes:**
- `find()`: Buscar múltiples documentos
- `findOne()`: Buscar un documento
- `findById()`: Buscar por ID
- `create()` / `save()`: Crear nuevo documento
- `findByIdAndUpdate()`: Actualizar
- `deleteOne()`: Eliminar

#### **4. Controlador (`docentes.controller.ts`) - RUTAS**
Define las **rutas HTTP** y conecta las peticiones con el servicio:

```typescript
@Controller('docentes')  // Todas las rutas empiezan con /api/docentes
@UseGuards(JwtAuthGuard) // Protege todas las rutas (requiere autenticación)
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Post()  // POST /api/docentes
  create(@Body() createDocenteDto: CreateDocenteDto) {
    return this.docentesService.create(createDocenteDto);
  }

  @Get()  // GET /api/docentes
  findAll() {
    return this.docentesService.findAll();
  }

  @Get(':id')  // GET /api/docentes/:id
  findOne(@Param('id') id: string) {
    return this.docentesService.findById(id);
  }

  @Put(':id')  // PUT /api/docentes/:id
  update(@Param('id') id: string, @Body() updateDocenteDto: UpdateDocenteDto) {
    return this.docentesService.update(id, updateDocenteDto);
  }

  @Delete(':id')  // DELETE /api/docentes/:id
  remove(@Param('id') id: string) {
    return this.docentesService.remove(id);
  }
}
```

**Decoradores de Rutas:**
- `@Controller('ruta')`: Define el prefijo de las rutas
- `@Get()`, `@Post()`, `@Put()`, `@Delete()`: Métodos HTTP
- `@Body()`: Extrae el cuerpo de la petición
- `@Param('id')`: Extrae parámetros de la URL
- `@UseGuards()`: Aplica protección (autenticación/autorización)

#### **5. Módulo (`docentes.module.ts`) - REGISTRO**
Registra el controlador, servicio y schema en NestJS:

```typescript
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Docente.name, schema: DocenteSchema }
    ]),
  ],
  controllers: [DocentesController],
  providers: [DocentesService],
  exports: [DocentesService], // Permite usar el servicio en otros módulos
})
export class DocentesModule {}
```

### 5.4 Autenticación y Autorización

#### **A. Módulo de Autenticación (`auth/`)**

**1. `auth.service.ts`**: Lógica de autenticación
- `validateUser()`: Verifica email y contraseña
- Busca en administradores → docentes → estudiantes
- Compara contraseñas hasheadas con `bcrypt`
- `login()`: Genera token JWT si las credenciales son válidas

```typescript
async login(loginDto: { email: string; password: string }) {
  const user = await this.validateUser(loginDto.email, loginDto.password);
  
  const payload = {
    email: user.email,
    sub: user._id,
    role: user.role,
  };
  
  const access_token = this.jwtService.sign(payload); // Genera JWT
  
  return { access_token, user };
}
```

**2. `strategies/jwt.strategy.ts`**: Estrategia de validación JWT
- Verifica que el token sea válido
- Extrae la información del usuario del token

**3. `common/guards/jwt-auth.guard.ts`**: Guard de autenticación
- Protege rutas que requieren estar autenticado
- Verifica el token JWT antes de permitir el acceso

```typescript
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

**4. `common/guards/roles.guard.ts`**: Guard de autorización
- Verifica que el usuario tenga el rol necesario
- Ejemplo: Solo administradores pueden acceder a ciertas rutas

#### **B. Flujo de Autenticación**

```
1. Usuario envía email y contraseña
   ↓
2. Frontend → POST /api/auth/login
   ↓
3. AuthService.validateUser() verifica credenciales
   ↓
4. Si son válidas, AuthService.login() genera JWT
   ↓
5. Backend devuelve { access_token, user }
   ↓
6. Frontend guarda token en localStorage
   ↓
7. Frontend incluye token en todas las peticiones: 
   Authorization: Bearer <token>
   ↓
8. JwtAuthGuard verifica el token en cada petición protegida
```

### 5.5 Otros Módulos Importantes

#### **Notificaciones (`notificaciones/`)**
- Envía emails a usuarios
- Registra historial de notificaciones
- Usa el módulo `mail/` para enviar correos

#### **Mail (`mail/`)**
- Configuración de SMTP (correo electrónico)
- Servicio para enviar emails usando `nodemailer`

#### **Common (`common/`)**
- **Guards**: Protección de rutas (JWT, roles)
- **Decorators**: Decoradores personalizados (`@Roles()`)

---

## 🗄️ 6. BASE DE DATOS - MONGODB

### 6.1 ¿Qué es MongoDB?
MongoDB es una base de datos **NoSQL** (documento-orientada). Guarda datos en formato **JSON** (llamados documentos).

### 6.2 Estructura de Datos

**Colecciones** (equivalente a "tablas" en SQL):
- `docentes`: Información de profesores
- `estudiantes`: Información de estudiantes
- `administradores`: Información de administradores
- `cursos`: Materias y asignaturas
- `horarios`: Horarios de clases
- `asistencia`: Registros de asistencia
- `notificaciones`: Historial de notificaciones enviadas

**Ejemplo de Documento (Docente):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "numeroCedula": "1234567890",
  "nombre": "Juan Pérez",
  "email": "juan@universidad.edu",
  "password": "$2a$10$hashedpassword...",
  "departamento": "Ingeniería",
  "especialidad": "Sistemas",
  "role": "docente",
  "activo": true,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 6.3 Conexión a MongoDB

En `app.module.ts`:
```typescript
MongooseModule.forRootAsync({
  useFactory: async (configService: ConfigService) => ({
    uri: configService.get<string>('MONGODB_URI') || 
         'mongodb://mongodb:27017/universidad',
  }),
})
```

**URI de MongoDB:**
- **En Docker**: `mongodb://mongodb:27017/universidad`
- **Local**: `mongodb://localhost:27017/universidad`
- **Cloud (MongoDB Atlas)**: `mongodb+srv://user:pass@cluster.mongodb.net/db`

---

## 🐳 7. DOCKER - CONTAINERIZACIÓN

### 7.1 ¿Qué es Docker?
Docker permite empaquetar aplicaciones en **contenedores** que incluyen todo lo necesario para ejecutarse.

### 7.2 Estructura Docker

#### **`docker-compose.yml`**
Define **3 servicios** que se ejecutan en contenedores separados:

```yaml
services:
  mongodb:      # Base de datos
    image: mongo:7
    ports: ["27017:27017"]
    
  backend:      # API NestJS
    build: ./backend
    ports: ["3000:3000"]
    depends_on: [mongodb]
    
  frontend:     # Aplicación React
    build: ./frontend
    ports: ["80:80"]
    depends_on: [backend]
```

**Red:**
Todos los servicios están en la misma red (`universidad-network`), por lo que pueden comunicarse usando los nombres de los servicios:
- Backend accede a MongoDB usando: `mongodb://mongodb:27017`
- Frontend accede a Backend usando: `http://backend:3000`

#### **Dockerfiles**

**`backend/Dockerfile`**:
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "run", "start:prod"]
```

**`frontend/Dockerfile`**:
```dockerfile
FROM node:18 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

El frontend se construye con Vite y luego se sirve con Nginx.

### 7.3 Script de Inicio (`iniciar-docker.ps1`)

Script de PowerShell que:
1. Verifica que Docker esté instalado y corriendo
2. Ejecuta `docker-compose up -d --build`
3. Muestra información útil (puertos, comandos)

**Para iniciar:**
```powershell
.\iniciar-docker.ps1
```

---

## 🔄 8. FLUJO COMPLETO DE UNA OPERACIÓN

### Ejemplo: Usuario inicia sesión

#### **1. Frontend (Usuario hace clic en "Iniciar Sesión")**
```typescript
// Login.tsx
const handleSubmit = async (e) => {
  e.preventDefault();
  const response = await authService.login(email, password);
  // authService hace: POST /api/auth/login
};
```

#### **2. Red (HTTP Request)**
```
POST http://localhost:3000/api/auth/login
Headers:
  Content-Type: application/json
Body:
  {
    "email": "juan@universidad.edu",
    "password": "miPassword123"
  }
```

#### **3. Backend - Controlador (`auth.controller.ts`)**
```typescript
@Post('login')
async login(@Body() loginDto: LoginDto) {
  return this.authService.login(loginDto);
}
```

#### **4. Backend - Servicio (`auth.service.ts`)**
```typescript
async login(loginDto) {
  // 1. Validar usuario
  const user = await this.validateUser(loginDto.email, loginDto.password);
  
  // 2. Buscar en MongoDB
  const docente = await this.docentesService.findByEmail(email);
  const passwordMatch = await bcrypt.compare(password, docente.password);
  
  // 3. Si es válido, generar JWT
  const token = this.jwtService.sign({ sub: user._id, role: user.role });
  
  // 4. Devolver respuesta
  return { access_token: token, user };
}
```

#### **5. Base de Datos (MongoDB)**
```javascript
// MongoDB busca en la colección 'docentes'
db.docentes.findOne({ email: "juan@universidad.edu" })
```

#### **6. Respuesta HTTP**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "nombre": "Juan Pérez",
    "email": "juan@universidad.edu",
    "role": "docente"
  }
}
```

#### **7. Frontend (Recibe respuesta)**
```typescript
// AuthContext.tsx
const login = async (email, password) => {
  const response = await authService.login(email, password);
  setUser(response.user);
  localStorage.setItem('token', response.access_token);
};
```

#### **8. Navegación**
Frontend redirige al usuario al Dashboard con su información cargada.

---

## 🔒 9. SEGURIDAD

### 9.1 Autenticación (¿Quién eres?)
- **JWT Tokens**: El servidor genera un token cuando el usuario inicia sesión
- El token contiene: ID del usuario, email, rol
- El frontend envía el token en cada petición: `Authorization: Bearer <token>`

### 9.2 Autorización (¿Qué puedes hacer?)
- **Roles**: administrador, docente, estudiante
- **Guards**: `JwtAuthGuard` verifica autenticación, `RolesGuard` verifica rol
- Rutas protegidas solo permiten acceso a usuarios con el rol adecuado

### 9.3 Encriptación
- **Contraseñas**: Se hashean con `bcrypt` antes de guardarse
- **JWT**: Se firman con una clave secreta (`JWT_SECRET`)

### 9.4 Validación
- **DTOs**: Validan que los datos sean correctos antes de procesarlos
- **Pipes**: Transforman y validan automáticamente

---

## 📦 10. DEPENDENCIAS PRINCIPALES

### Backend (`backend/package.json`)
- `@nestjs/core`: Framework NestJS
- `@nestjs/mongoose`: Integración con MongoDB
- `@nestjs/jwt`: Generación y validación de JWT
- `@nestjs/passport`: Autenticación
- `mongoose`: Driver de MongoDB
- `bcryptjs`: Encriptación de contraseñas
- `class-validator`: Validación de DTOs
- `nodemailer`: Envío de emails
- `@nestjs/swagger`: Documentación de API

### Frontend (`frontend/package.json`)
- `react`: Biblioteca de UI
- `react-dom`: Renderizado en navegador
- `react-router-dom`: Navegación
- `axios`: Cliente HTTP
- `vite`: Build tool (rápido)
- `typescript`: Tipado estático

---

## 🚀 11. COMANDOS IMPORTANTES

### Desarrollo Local

**Backend:**
```bash
cd backend
npm install          # Instalar dependencias
npm run dev          # Iniciar en modo desarrollo
```

**Frontend:**
```bash
cd frontend
npm install          # Instalar dependencias
npm run dev          # Iniciar servidor de desarrollo (puerto 5173)
```

### Producción con Docker

```powershell
# Iniciar todo
.\iniciar-docker.ps1

# O manualmente
docker-compose up -d --build

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

---

## 📊 12. RESUMEN: PATRÓN MVC EN NESTJS

| Capa | Responsabilidad | Ejemplo |
|------|----------------|---------|
| **Controller** | Recibe peticiones HTTP | `docentes.controller.ts` |
| **Service** | Lógica de negocio | `docentes.service.ts` |
| **Schema** | Modelo de datos | `docente.schema.ts` |
| **DTO** | Validación de entrada | `create-docente.dto.ts` |

**Flujo:**
```
HTTP Request → Controller → Service → MongoDB
                ↓
HTTP Response ← Controller ← Service ← MongoDB
```

---

## 🎓 13. CONCEPTOS CLAVE PARA ENTENDER

1. **API REST**: Backend expone endpoints HTTP (GET, POST, PUT, DELETE)
2. **Estado de Autenticación**: Se guarda en React Context y localStorage
3. **Tokens JWT**: Se incluyen en cada petición para autenticación
4. **Validación**: Se valida tanto en frontend (UX) como backend (seguridad)
5. **Módulos NestJS**: Organizan código por funcionalidad
6. **MongoDB**: Guarda documentos JSON en colecciones
7. **Docker**: Empaqueta toda la aplicación para fácil despliegue

---

## 📝 14. PRÓXIMOS PASOS PARA ESTUDIAR

1. **Leer el código**: Empieza por `main.ts` del backend y `App.tsx` del frontend
2. **Probar las rutas**: Usa Swagger (`http://localhost:3000/api-docs`) para probar la API
3. **Revisar un módulo completo**: Estudia el módulo de `docentes` como ejemplo
4. **Entender el flujo de autenticación**: Desde login hasta acceso a rutas protegidas
5. **Experimentar**: Modifica un endpoint y ve cómo se refleja en el frontend

---

## ❓ 15. PREGUNTAS FRECUENTES

**¿Por qué usar TypeScript?**
- Detección de errores antes de ejecutar
- Mejor autocompletado en el editor
- Código más mantenible

**¿Por qué usar MongoDB?**
- Flexible (no necesita esquema rígido)
- Fácil de usar con JavaScript/TypeScript
- Escalable

**¿Por qué usar Docker?**
- Mismo ambiente en desarrollo y producción
- Fácil de desplegar
- Aísla dependencias

**¿Cómo funciona CORS?**
- El backend permite peticiones desde el frontend (diferente puerto)
- Sin CORS, el navegador bloquearía las peticiones

**¿Qué es un JWT?**
- Token que contiene información del usuario
- Firmado digitalmente por el servidor
- El cliente lo envía en cada petición

---

¡Espero que esta explicación te ayude a entender completamente el proyecto! 🎉

