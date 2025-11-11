# 🚀 Inicio Rápido

## Prerrequisitos

- **Node.js** (v14+) - [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)
- **Visual Studio Code** (opcional)

## Pasos para Ejecutar

### 1️⃣ Instalar Dependencias

```bash
npm install
```

### 2️⃣ Compilar TypeScript

```bash
npm run build
```

Esto genera la carpeta `dist/` con el código JavaScript compilado.

### 3️⃣ Ejecutar el Servidor

```bash
npm start
```

Deberías ver:
```
🚀 Servidor ejecutándose en http://localhost:3000
📝 Rutas disponibles:
   CATEGORÍAS:
   - POST   /api/categorias
   - GET    /api/categorias
   - GET    /api/categorias/:id
   - PUT    /api/categorias/:id
   - DELETE /api/categorias/:id
   MODELOS DE TRAJE:
   - POST   /api/modelos
   - GET    /api/modelos/:id
   - GET    /api/modelos/categoria/:categoriaId
   - PUT    /api/modelos/:id
   - DELETE /api/modelos/:id
```

### 4️⃣ Probar la API

#### Opción A: Usando REST Client (Recomendado)

1. Instalar extensión en VS Code: **REST Client** (humao.rest-client)
2. Abrir archivo `ejemplos.rest`
3. Hacer clic en "Send Request" sobre cada línea

#### Opción B: Usando cURL

```bash
# Crear una categoría
curl -X POST http://localhost:3000/api/categorias \
  -H "Content-Type: application/json" \
  -d '{"id":"cat-001","nombre":"Trajes Formales"}'

# Listar categorías
curl http://localhost:3000/api/categorias

# Obtener salud del servidor
curl http://localhost:3000/health
```

#### Opción C: Usando Postman

1. Descargar [Postman](https://www.postman.com/downloads/)
2. Crear una colección con las rutas del archivo `ejemplos.rest`

---

## 📁 Estructura de Carpetas

```
AlquilerTrajes/
├── src/                           # Código fuente TypeScript
│   ├── dominio/                   # Entidades del negocio
│   ├── aplicacion/casos_de_uso/   # Lógica de aplicación
│   ├── infraestructura/           # Acceso a datos
│   ├── interfaz/                  # Controladores y rutas
│   ├── contenedor.ts              # Inyección de dependencias
│   └── main.ts                    # Entrada de la aplicación
├── dist/                          # Código compilado (generado)
├── node_modules/                  # Dependencias (generado)
├── package.json                   # Configuración del proyecto
├── tsconfig.json                  # Configuración de TypeScript
├── .gitignore                     # Archivos ignorados por git
├── README.md                      # Documentación principal
├── DESARROLLO.md                  # Guía de desarrollo
├── DB_INTEGRACION.md              # Guía de base de datos
├── PROYECTO.md                    # Resumen del proyecto
├── ejemplos.rest                  # Ejemplos de API
└── .env.example                   # Variables de entorno ejemplo
```

---

## 🔧 Modo Desarrollo

Para desarrollo con recarga automática:

```bash
npm run watch
```

En otra terminal, ejecuta el servidor:

```bash
npm run dev
```

Esto usa `ts-node` para ejecutar TypeScript directamente sin compilar.

---

## 📝 Variables de Entorno

Copiar `.env.example` a `.env` y modificar según sea necesario:

```bash
cp .env.example .env
```

Contenido de `.env`:
```
NODE_ENV=development
PORT=3000
HOST=localhost
```

---

## 🐛 Solución de Problemas

### Error: "Cannot find module 'express'"

**Solución:**
```bash
npm install
npm run build
```

### El puerto 3000 está ocupado

**Solución 1:** Cambiar el puerto en `src/main.ts`
```typescript
const puerto = 3001; // Cambiar a otro puerto
```

**Solución 2:** Matar el proceso que usa el puerto
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :3000
kill -9 [PID]
```

### Error de compilación de TypeScript

**Solución:**
```bash
npm run build
```

Si persiste, verificar que `tsconfig.json` sea válido.

---

## 📊 Comandos npm

```bash
npm install              # Instalar dependencias
npm run build           # Compilar TypeScript
npm start               # Ejecutar en producción
npm run dev             # Ejecutar en desarrollo
npm run watch           # Ver cambios automáticamente
npm run clean           # Limpiar dist/
npm test                # Ejecutar tests (cuando se agreguen)
```

---

## 🎯 Flujo de Desarrollo Típico

1. **Crear archivo TypeScript**
   ```bash
   # Editar archivo en src/
   ```

2. **Compilar cambios**
   ```bash
   npm run build
   ```

3. **Ejecutar y probar**
   ```bash
   npm start
   # O en desarrollo:
   npm run dev
   ```

4. **Probar API**
   - Usar `ejemplos.rest` con REST Client
   - O usar cURL/Postman

---

## 🔄 Ciclo de Vida de una Solicitud

```
Cliente HTTP
    ↓
Express Route (src/interfaz/rutas/)
    ↓
Controlador (src/interfaz/controladores/)
    ↓
Caso de Uso (src/aplicacion/casos_de_uso/)
    ↓
Entidad de Dominio (src/dominio/)
    ↓
Puerto (src/infraestructura/puertos/)
    ↓
Adaptador/Repositorio (src/infraestructura/adaptadores/)
    ↓
Respuesta JSON
```

---

## 📚 Documentación Relacionada

- **README.md** - Descripción general del proyecto
- **DESARROLLO.md** - Cómo agregar nuevas funcionalidades
- **DB_INTEGRACION.md** - Integración con bases de datos
- **PROYECTO.md** - Estadísticas y overview
- **ejemplos.rest** - Ejemplos de solicitudes HTTP

---

## 💡 Consejos

1. **Use TypeScript strictly** - Ayuda a prevenir errores
2. **Siga la estructura** - Mantiene el código organizado
3. **Escriba tests** - Especialmente para casos de uso
4. **Documente el código** - Usa comentarios TSDoc
5. **Verifique tipos** - VS Code ayuda mucho con esto

---

## 🚀 Próximos Pasos

1. Agregar **validación** de datos
2. Escribir **tests unitarios**
3. Integrar **base de datos real**
4. Agregar **autenticación**
5. Documentar con **Swagger/OpenAPI**
6. Desplegar con **Docker**

---

## ❓ Preguntas Frecuentes

### ¿Cómo agrego una nueva entidad?
Ver **DESARROLLO.md**

### ¿Cómo cambio de en-memoria a base de datos?
Ver **DB_INTEGRACION.md**

### ¿Por qué compilar si hay ts-node?
Porque en producción necesitas JavaScript compilado.

### ¿Puedo usar módulos ES6?
Sí, agrega `"module": "esnext"` en `tsconfig.json`

### ¿Cómo escribo tests?
1. Instalar: `npm install --save-dev jest @types/jest ts-jest`
2. Crear archivos en `test/`
3. Correr: `npm test`

---

## 📞 Soporte

Si tienes dudas:
1. Lee el archivo README.md
2. Revisa los archivos DESARROLLO.md
3. Mira el código existente (es tu mejor ejemplo)
4. Consulta DB_INTEGRACION.md para bases de datos

¡Éxito con tu proyecto! 🎉
