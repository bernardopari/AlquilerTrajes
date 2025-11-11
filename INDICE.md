# 📑 Índice de Documentación

Bienvenido al proyecto **Alquiler de Trajes** - Backend con Arquitectura Hexagonal.

## 🚀 Para Empezar

👉 **[INICIO_RAPIDO.md](./INICIO_RAPIDO.md)** - Comienza aquí para ejecutar el proyecto

### Resumen rápido:
```bash
npm install      # Instalar dependencias
npm run build    # Compilar TypeScript
npm start        # Ejecutar el servidor
```

---

## 📚 Documentación Completa

### 1. **[README.md](./README.md)** - Descripción General
- Estructura del proyecto
- Rutas API disponibles
- Cómo ejecutar
- Dependencias
- Patrones de diseño

### 2. **[DESARROLLO.md](./DESARROLLO.md)** - Guía de Desarrollo
- Cómo agregar una nueva entidad
- Ejemplo práctico paso a paso
- Flujo de dependencias
- Testing (próxima mejora)
- Checklist para nuevas funcionalidades

### 3. **[DB_INTEGRACION.md](./DB_INTEGRACION.md)** - Integración de Base de Datos
- MySQL con Sequelize
- PostgreSQL con Prisma
- MongoDB con Mongoose
- Cómo cambiar de en-memoria a base de datos real

### 4. **[PROYECTO.md](./PROYECTO.md)** - Resumen del Proyecto
- Estado actual
- Estadísticas (24 archivos TypeScript)
- Rutas API disponibles
- Dependencias
- Próximas mejoras
- Ventajas de la arquitectura

---

## 🔗 Archivos Importantes

| Archivo | Descripción |
|---------|-------------|
| **ejemplos.rest** | Ejemplos de solicitudes HTTP para probar la API |
| **.env.example** | Plantilla de variables de entorno |
| **tsconfig.json** | Configuración de TypeScript |
| **package.json** | Dependencias y scripts del proyecto |
| **AlquilerTrajes.code-workspace** | Configuración del workspace de VS Code |

---

## 🏗️ Estructura de Carpetas

```
src/
├── dominio/                    # Entidades del negocio
│   ├── Categoria.ts
│   ├── ModeloDeTraje.ts
│   └── Catalogo.ts
├── aplicacion/                 # Casos de uso
│   └── casos_de_uso/
│       ├── CrearCategoria.ts
│       ├── ObtenerCategoria.ts
│       ├── ListarCategorias.ts
│       ├── EditarCategoria.ts
│       ├── EliminarCategoria.ts
│       ├── CrearModeloDeTraje.ts
│       ├── ObtenerModeloDeTraje.ts
│       ├── ListarModelos.ts
│       ├── EditarModeloDeTraje.ts
│       └── EliminarModeloDeTraje.ts
├── infraestructura/            # Puertos y adaptadores
│   ├── puertos/
│   │   ├── IRepositorioCategoria.ts
│   │   ├── IRepositorioModeloDeTraje.ts
│   │   └── IRepositorioCatalogo.ts
│   └── adaptadores/
│       ├── RepositorioCategoriaEnMemoria.ts
│       └── RepositorioModeloDeTrajeEnMemoria.ts
├── interfaz/                   # Controladores y rutas
│   ├── controladores/
│   │   ├── ControladorCategoria.ts
│   │   └── ControladorModeloDeTraje.ts
│   └── rutas/
│       ├── rutasCategoria.ts
│       └── rutasModeloDeTraje.ts
├── contenedor.ts               # Inyección de dependencias
└── main.ts                     # Entrada de la aplicación
```

---

## 📡 API Endpoints

### Categorías
- `POST /api/categorias` - Crear
- `GET /api/categorias` - Listar
- `GET /api/categorias/:id` - Obtener
- `PUT /api/categorias/:id` - Editar
- `DELETE /api/categorias/:id` - Eliminar

### Modelos de Traje
- `POST /api/modelos` - Crear
- `GET /api/modelos/:id` - Obtener
- `GET /api/modelos/categoria/:categoriaId` - Listar por categoría
- `PUT /api/modelos/:id` - Editar
- `DELETE /api/modelos/:id` - Eliminar

### Sistema
- `GET /health` - Estado del servidor

---

## 🎯 Mapa de Aprendizaje

```
Principiante
    ↓
Leer: README.md, INICIO_RAPIDO.md
Ejecutar: npm install, npm start
Probar: ejemplos.rest
    ↓
Intermedio
    ↓
Leer: DESARROLLO.md
Explorar: Código fuente
Entender: Arquitectura hexagonal
    ↓
Avanzado
    ↓
Leer: DB_INTEGRACION.md, PROYECTO.md
Agregar: Nuevas entidades
Integrar: Base de datos real
```

---

## 🧠 Conceptos Clave

### Arquitectura Hexagonal
- Separación en 4 capas: Dominio, Aplicación, Infraestructura, Interfaz
- Cada capa tiene responsabilidades claras
- Fácil de testear, mantener y escalar

### Inyección de Dependencias
- Contenedor singleton que gestiona todas las dependencias
- Fácil cambiar implementaciones
- Desacoplamiento entre capas

### Casos de Uso
- Cada operación es un caso de uso independiente
- Lógica reutilizable
- Fácil de testear

### Puertos y Adaptadores
- Puertos: Interfaces que definen contratos
- Adaptadores: Implementaciones concretas (repositorios, servicios, etc.)
- Permite múltiples implementaciones del mismo puerto

---

## 📋 Checklist de Primeros Pasos

- [ ] Leer **INICIO_RAPIDO.md**
- [ ] Ejecutar `npm install`
- [ ] Ejecutar `npm run build`
- [ ] Ejecutar `npm start`
- [ ] Probar con `ejemplos.rest`
- [ ] Leer **README.md** para entender la estructura
- [ ] Explorar el código fuente
- [ ] Leer **DESARROLLO.md** para aprender a agregar funcionalidades

---

## 🚀 Próximas Acciones

### Corto Plazo
1. Entender la arquitectura actual
2. Probar todos los endpoints
3. Agregar validación de datos

### Mediano Plazo
4. Escribir tests unitarios
5. Integrar una base de datos real
6. Agregar autenticación

### Largo Plazo
7. Documentar con Swagger/OpenAPI
8. Desplegar con Docker
9. Agregar CI/CD

---

## ❓ Preguntas Frecuentes Rápidas

**P: ¿Dónde empiezo?**
R: Lee INICIO_RAPIDO.md y ejecuta npm start

**P: ¿Cómo agrego una nueva entidad?**
R: Lee DESARROLLO.md - tiene un ejemplo completo

**P: ¿Cómo integro una base de datos?**
R: Lee DB_INTEGRACION.md - tiene 3 opciones

**P: ¿Es necesario compilar?**
R: Sí para producción. Para desarrollo puedes usar npm run dev

**P: ¿Qué ports usa?**
R: 3000 por defecto (configurable en main.ts)

---

## 🔗 Enlaces Útiles

- [TypeScript](https://www.typescriptlang.org/)
- [Express.js](https://expressjs.com/)
- [Arquitectura Hexagonal](https://alistair.cockburn.us/hexagonal-architecture/)
- [Clean Code](https://blog.cleancoder.com/)
- [Node.js](https://nodejs.org/)

---

## 📞 Soporte

Si encuentras problemas:
1. Revisa el archivo **INICIO_RAPIDO.md** - Sección "Solución de Problemas"
2. Verifica que Node.js y npm estén instalados correctamente
3. Revisa los logs del servidor
4. Consulta la documentación de las herramientas utilizadas

---

## ✨ Características Destacadas

✓ **Arquitectura Hexagonal** - Código bien organizado y escalable  
✓ **TypeScript** - Tipado estático para menos errores  
✓ **Express.js** - Framework web simple y poderoso  
✓ **Inyección de Dependencias** - Fácil testing y mantenimiento  
✓ **CommonJS** - Módulos nativos de Node.js  
✓ **Documentación Completa** - Guías paso a paso  

---

## 📄 Historial de Cambios

### v1.0.0 (Actual)
- Arquitectura hexagonal implementada
- 2 entidades: Categoría y ModeloDeTraje
- CRUD completo
- 24 archivos TypeScript
- Documentación completa
- Servidor Express ejecutándose en puerto 3000

---

¡Bienvenido! Comienza con [INICIO_RAPIDO.md](./INICIO_RAPIDO.md) 🚀
