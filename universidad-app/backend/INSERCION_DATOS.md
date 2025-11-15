# 📊 Flujo de Inserción de Datos en MongoDB

## 🗄️ Ubicación en la Base de Datos

**Base de Datos:** `universidad`  
**Colección:** `docentes`  
**Cluster:** MongoDB Atlas (Cloud)

### URI de Conexión:
```
mongodb+srv://Proyecto_DS_II:5tGOjQkDhH67sf9t@cluster0.uux2ndk.mongodb.net/universidad
```

---

## 🔄 Flujo de Inserción

### 1. **Script de Seed** (`backend/src/scripts/seed.ts`)
```typescript
// Línea 33-36: Aquí se llama al servicio para crear el usuario
const hashedPassword = await bcrypt.hash(testUser.password, 10);
const user = await docentesService.create({
  ...testUser,
  password: hashedPassword,
});
```

### 2. **DocentesService** (`backend/src/docentes/docentes.service.ts`)
```typescript
// Línea 22-25: Método create() que realiza la inserción
async create(createDocenteDto: any): Promise<DocenteDocument> {
  const createdDocente = new this.docenteModel(createDocenteDto);
  return createdDocente.save(); // ← AQUÍ SE INSERTA EN MONGODB
}
```

### 3. **Schema Definition** (`backend/src/docentes/schemas/docente.schema.ts`)
```typescript
// Línea 6-31: Define la estructura del documento
@Schema({ timestamps: true })  // ← Agrega createdAt y updatedAt automáticamente
export class Docente {
  @Prop({ required: true })
  nombre: string;
  
  @Prop({ required: true, unique: true })
  email: string;
  
  // ... más campos
}
```

### 4. **Module Registration** (`backend/src/docentes/docentes.module.ts`)
```typescript
// Línea 9: Registra el schema con Mongoose
MongooseModule.forFeature([
  { name: Docente.name, schema: DocenteSchema }
])
// Mongoose pluraliza "Docente" → "docentes" (nombre de la colección)
```

### 5. **Conexión a MongoDB** (`backend/src/app.module.ts`)
```typescript
// Línea 17-24: Configuración de la conexión
MongooseModule.forRootAsync({
  useFactory: async (configService: ConfigService) => ({
    uri: configService.get<string>('MONGODB_URI') || 
         'mongodb+srv://.../universidad'
  }),
})
```

---

## 📍 Resumen: Dónde se Inserta

1. **Base de Datos:** `universidad` (definida en la URI de conexión)
2. **Colección:** `docentes` (Mongoose pluraliza automáticamente "Docente")
3. **Método de Inserción:** `docenteModel.save()` en `DocentesService.create()`
4. **Ubicación del Código:** 
   - Script: `backend/src/scripts/seed.ts` (línea 33)
   - Servicio: `backend/src/docentes/docentes.service.ts` (línea 24)

---

## 🔍 Verificación

Para verificar la inserción, puedes:

1. **Usar el script de prueba:**
   ```bash
   npm run test:db
   ```

2. **Consultar directamente en MongoDB Atlas:**
   - Base de datos: `universidad`
   - Colección: `docentes`
   - Documento con email: `admin@universidad.edu`

3. **Usar MongoDB Compass o mongo shell:**
   ```javascript
   use universidad
   db.docentes.find({ email: "admin@universidad.edu" })
   ```

