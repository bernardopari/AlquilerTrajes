# 🎩 Alquiler de Trajes - Backend

Backend para el sistema de alquiler de trajes implementado con **Node.js**, **TypeScript** y **Arquitectura Hexagonal**.

## 📋 Estructura del Proyecto

```
src/
├── dominio/                          # Capa de Dominio
│   ├── Categoria.ts                 # Entidad de Categoría
│   ├── ModeloDeTraje.ts             # Entidad de Modelo de Traje
│   └── Catalogo.ts                  # Entidad de Catálogo
│
├── aplicacion/                       # Capa de Aplicación
│   └── casos_de_uso/
│       ├── CrearCategoria.ts        # Caso de uso: Crear categoría
│       ├── ObtenerCategoria.ts      # Caso de uso: Obtener categoría
│       ├── ListarCategorias.ts      # Caso de uso: Listar categorías
│       ├── EditarCategoria.ts       # Caso de uso: Editar categoría
│       └── EliminarCategoria.ts     # Caso de uso: Eliminar categoría
│
├── infraestructura/                  # Capa de Infraestructura
│   ├── puertos/
│   │   ├── IRepositorioCategoria.ts
│   │   ├── IRepositorioModeloDeTraje.ts
│   │   └── IRepositorioCatalogo.ts
│   └── adaptadores/
│       ├── RepositorioCategoriaEnMemoria.ts
│       └── RepositorioModeloDeTrajeEnMemoria.ts
│
├── interfaz/                         # Capa de Interfaz
│   ├── controladores/
│   │   └── ControladorCategoria.ts  # Controlador de categorías
│   └── rutas/
│       └── rutasCategoria.ts        # Rutas de categorías
│
├── contenedor.ts                     # Inyección de Dependencias (DI Container)
└── main.ts                           # Punto de entrada de la aplicación
```

## 🏗️ Arquitectura Hexagonal

La arquitectura está organizada en **4 capas**:

### 1. **Dominio** 🎯
- Contiene las entidades del negocio
- Sin dependencias externas
- Lógica de negocio pura

### 2. **Aplicación** 🔄
- Implementa los **casos de uso**
- Orquesta las operaciones del dominio
- Comunica entre el dominio y la infraestructura

### 3. **Infraestructura** 🔧
- **Puertos**: Interfaces que definen contratos
- **Adaptadores**: Implementaciones concretas (Base de datos, servicios externos)
- Actualmente usa repositorios **en memoria** para simplificar

### 4. **Interfaz** 🌐
- **Controladores**: Manejan las peticiones HTTP
- **Rutas**: Definen los endpoints
- Adapta las peticiones HTTP a los casos de uso

## 🚀 Cómo Ejecutar

### Requisitos previos
- **Node.js** (v14 o superior)
- **npm** o **yarn**

### Instalación

```bash
npm install
```

### Compilar TypeScript

```bash
npm run build
```

### Ejecutar en desarrollo

```bash
npm run dev
```

### Ejecutar en producción

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📡 API Endpoints

### Categorías

#### Crear categoría
```http
POST /api/categorias
Content-Type: application/json

{
  "id": "cat-001",
  "nombre": "Trajes Formales"
}
```

#### Listar todas las categorías
```http
GET /api/categorias
```

#### Obtener categoría por ID
```http
GET /api/categorias/cat-001
```

#### Editar categoría
```http
PUT /api/categorias/cat-001
Content-Type: application/json

{
  "nombre": "Trajes Formales Modernos"
}
```

#### Eliminar categoría
```http
DELETE /api/categorias/cat-001
```

#### Health Check
```http
GET /health
```

## 🔄 Flujo de Dependencias

```
Interfaz (Express)
    ↓
Controladores
    ↓
Casos de Uso (Aplicación)
    ↓
Entidades (Dominio) ← Puertos (Infraestructura)
    ↓
Adaptadores (Repositorios)
```

## 💡 Inyección de Dependencias

El proyecto usa un **contenedor singleton** (`Contenedor.ts`) para gestionar las dependencias:

```typescript
const contenedor = Contenedor.obtenerInstancia();
const controlador = contenedor.obtenerControladorCategoria();
```

## 🛠️ Extensión del Proyecto

### Agregar una nueva entidad

1. Crear la entidad en `src/dominio/`
2. Crear la interfaz del puerto en `src/infraestructura/puertos/`
3. Crear el adaptador en `src/infraestructura/adaptadores/`
4. Crear los casos de uso en `src/aplicacion/casos_de_uso/`
5. Crear el controlador en `src/interfaz/controladores/`
6. Crear las rutas en `src/interfaz/rutas/`
7. Registrar en el contenedor (`src/contenedor.ts`)

## 🔌 Integración con Base de Datos

Para agregar una base de datos real (MySQL, PostgreSQL, MongoDB):

1. Crear un nuevo adaptador que implemente la interfaz del puerto
2. Reemplazar el repositorio en memoria en el contenedor
3. Instalar las dependencias necesarias (orm, driver, etc.)

Ejemplo:
```typescript
// src/infraestructura/adaptadores/RepositorioCategoriaMySQL.ts
export class RepositorioCategoriaMySQL implements IRepositorioCategoria {
  // Implementación con conexión a MySQL
}
```

## 📦 Dependencias

- **express**: Framework web
- **typescript**: Lenguaje con tipado estático
- **ts-node**: Ejecutar TypeScript directamente
- **@types/express**: Tipos para Express
- **@types/node**: Tipos para Node.js

## 📝 Notas Importantes

- Los módulos usan **CommonJS** (módulos de Node tradicionales)
- Los imports/exports se hacen con `import`/`export` (se transpilan a CommonJS)
- El código compilado estará en la carpeta `dist/`
- Los repositorios están en memoria; para persistencia, implementar adaptadores

## 🎓 Patrón de Diseño

Este proyecto implementa los siguientes patrones:

- **Hexagonal Architecture**: Separación de capas
- **Dependency Injection**: Contenedor de inyección
- **Repository Pattern**: Acceso a datos abstracto
- **Use Case Pattern**: Casos de uso independientes
- **Adapter Pattern**: Adaptadores para diferentes tecnologías
