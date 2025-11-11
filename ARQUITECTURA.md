# 🏗️ Arquitectura del Proyecto

## Diagrama de Capas

```
┌─────────────────────────────────────────────────────────────┐
│                   CAPA DE INTERFAZ (UI)                     │
│                                                             │
│  Express Routes          Controladores                      │
│  ┌─────────────────┐    ┌──────────────────┐              │
│  │ rutasCategoria  │───→│ControladorCat...  │              │
│  ├─────────────────┤    ├──────────────────┤              │
│  │ rutasModelo     │───→│ControladorModelo  │              │
│  └─────────────────┘    └──────────────────┘              │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│              CAPA DE APLICACIÓN (LÓGICA)                    │
│                                                             │
│  Casos de Uso                                               │
│  ┌──────────────────┐  ┌──────────────────┐               │
│  │ CrearCategoria   │  │ CrearModeloTraje  │               │
│  │ ObtenerCat...    │  │ ObtenerModeloTraje│               │
│  │ ListarCategorias │  │ ListarModelos     │               │
│  │ EditarCategorias │  │ EditarModeloTraje │               │
│  │ EliminarCat...   │  │ EliminarModeloTraje│              │
│  └──────────────────┘  └──────────────────┘               │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│              CAPA DE DOMINIO (NEGOCIO)                      │
│                                                             │
│  Entidades (Objetos de Negocio)                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Categoria   │  │ModeloDeTraje │  │  Catalogo    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│          CAPA DE INFRAESTRUCTURA (DATOS)                    │
│                                                             │
│  Puertos (Contratos)          Adaptadores (Impl.)          │
│  ┌─────────────────────────┐  ┌────────────────────────┐   │
│  │IRepositorioCategoria    │→ │RepositorioCat...Mem   │   │
│  │IRepositorioModeloTraje  │→ │RepositorioModeloMem   │   │
│  │IRepositorioCatalogo     │  │(Próximos: MySQL, PG)   │   │
│  └─────────────────────────┘  └────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                      │
              ┌───────▼────────┐
              │  BASE DE DATOS  │
              │   (En Memoria)  │
              │  (Extensible)   │
              └─────────────────┘
```

## Flujo de una Solicitud HTTP

```
1. Cliente HTTP
   │
   ▼
2. Express Route
   │ POST /api/categorias
   ▼
3. Controlador
   │ ControladorCategoria.crear()
   ▼
4. Caso de Uso
   │ CrearCategoria.ejecutar()
   ▼
5. Dominio
   │ new Categoria(id, nombre)
   ▼
6. Puerto (Interfaz)
   │ IRepositorioCategoria.guardar()
   ▼
7. Adaptador (Repositorio)
   │ RepositorioCategoriaEnMemoria.guardar()
   ▼
8. Almacenamiento
   │ Map.set(id, categoria)
   ▼
9. Respuesta JSON
   │ { id, nombre }
   ▼
10. Cliente HTTP
```

## Inyección de Dependencias

```
                    ┌──────────────────┐
                    │   CONTENEDOR     │
                    │   (Singleton)    │
                    └────────┬─────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Repositorios │    │ Casos de Uso │    │ Controladores│
│              │    │              │    │              │
│ • CategoriaMem   │ • Crear...   │    │ • Categoría  │
│ • ModeloMem  │    │ • Obtener... │    │ • Modelo     │
└──────────────┘    │ • Listar...  │    └──────────────┘
                    │ • Editar...  │
                    │ • Eliminar.. │
                    └──────────────┘

        ┌─────────────────────┬─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
   Inyección      Inyección en      Inyección en
   en Casos       Controladores     main.ts
   de Uso
```

## Descomposición de la Arquitectura

### Dominio
```
Responsable de:
✓ Definir entidades del negocio
✓ Lógica de negocio pura
✓ SIN dependencias externas

Ejemplo: class Categoria { getId(), getNombre() }
```

### Aplicación
```
Responsable de:
✓ Orquestar casos de uso
✓ Usar entidades del dominio
✓ Acceder a puertos
✓ Implementar la lógica de aplicación

Ejemplo: class CrearCategoria {
  constructor(repositorio) { }
  ejecutar(id, nombre) { }
}
```

### Infraestructura
```
Responsable de:
✓ Definir interfaces (puertos)
✓ Implementar adaptadores
✓ Acceso a tecnologías externas

Ejemplo:
- Puerto: IRepositorioCategoria
- Adaptador: RepositorioCategoriaEnMemoria
```

### Interfaz
```
Responsable de:
✓ Adaptar solicitudes HTTP a la aplicación
✓ Manejar controladores
✓ Definir rutas Express
✓ Responder en JSON

Ejemplo:
- Ruta: POST /api/categorias
- Controlador: ControladorCategoria
```

## Ciclo de Vida de los Objetos

```
┌─────────────────────────────────────────┐
│     CONTENEDOR (creación única)        │
├─────────────────────────────────────────┤
│                                        │
│ 1. Crear Repositorios                  │
│    RepositorioCategoriaEnMemoria       │
│                                        │
│ 2. Crear Casos de Uso                  │
│    CrearCategoria(repo)                │
│                                        │
│ 3. Crear Controladores                 │
│    ControladorCategoria(casoDeUso)     │
│                                        │
│ 4. Registrar en Express                │
│    app.use("/api/categorias", rutas)   │
│                                        │
└─────────────────────────────────────────┘
         (Se ejecuta UNA SOLA VEZ)
```

## Dependencias entre Capas

```
            Interfaz
              │
              ▼ depende
           Aplicación
              │
              ▼ depende
            Dominio
            
            ────────────────────
            
          Infraestructura
              │
              ▼ depende
            Dominio
            
Nota: Infraestructura NO depende de Aplicación
      Esto permite cambiar implementaciones sin afectar la lógica
```

## Ejemplo: Agregar una Nueva Entidad

```
1. Crear Entidad
   src/dominio/Traje.ts

2. Crear Puerto
   src/infraestructura/puertos/IRepositorioTraje.ts

3. Crear Adaptador
   src/infraestructura/adaptadores/RepositorioTrajeEnMemoria.ts

4. Crear Casos de Uso
   src/aplicacion/casos_de_uso/CrearTraje.ts
   src/aplicacion/casos_de_uso/ObtenerTraje.ts
   ...

5. Crear Controlador
   src/interfaz/controladores/ControladorTraje.ts

6. Crear Rutas
   src/interfaz/rutas/rutasTraje.ts

7. Actualizar Contenedor
   src/contenedor.ts

8. Actualizar main.ts
   app.use("/api/trajes", ...)
```

## Comparación: Antes vs Después

### ANTES (Sin Arquitectura Hexagonal)
```
app.post("/crear-categoria", (req, res) => {
  const categoria = new Categoria(req.body.id, req.body.nombre);
  const db = new BaseDatos();  // ← Acoplado a BD
  db.INSERT("categorias", categoria);
  res.json(categoria);
});
```
❌ Acoplado a Express, Base de Datos
❌ Difícil de testear
❌ Difícil de cambiar tecnologías

### DESPUÉS (Con Arquitectura Hexagonal)
```
// main.ts
app.use("/api/categorias", crearRutasCategoria(controlador));

// rutasCategoria.ts
router.post("/", (req, res) => controlador.crear(req, res));

// ControladorCategoria.ts
async crear(req, res) {
  const categoria = await this.crearCategoria.ejecutar(id, nombre);
  res.json(categoria.toJSON());
}

// CrearCategoria.ts (Caso de Uso)
async ejecutar(id, nombre) {
  const categoria = new Categoria(id, nombre);
  await this.repositorio.guardar(categoria);
  return categoria;
}

// Contenedor.ts (Inyección)
this.repositorio = new RepositorioCategoriaEnMemoria();
this.crearCategoria = new CrearCategoria(repositorio);
```
✓ Desacoplado
✓ Fácil de testear
✓ Fácil cambiar tecnologías

## Testabilidad

```
SIN Arquitectura         CON Arquitectura Hexagonal
────────────────         ──────────────────────────

❌ Difícil testear        ✓ Fácil testear cada capa
   porque todo está      
   acoplado              ✓ Mock del repositorio
                           para tests
                         
                         ✓ Tests sin base de datos
                         
                         ✓ Tests sin Express

const repo = new RepositorioCategoriaEnMemoria();
const casoDeUso = new CrearCategoria(repo);
const resultado = await casoDeUso.ejecutar("cat-1", "Formal");
expect(resultado.getNombre()).toBe("Formal");
```

## Ventajas Visuales

```
┌──────────────────────────────────────────────────────────┐
│           VENTAJAS DE LA ARQUITECTURA                    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│ 🎯 Independencia de Frameworks                           │
│    Express → Fastify sin cambiar lógica de negocio       │
│                                                          │
│ 🧪 Testabilidad                                          │
│    Prueba casos de uso sin base de datos                 │
│                                                          │
│ 📦 Modularidad                                           │
│    Cada componente es independiente y reutilizable       │
│                                                          │
│ 🔄 Mantenibilidad                                        │
│    Código claro, organizado y fácil de entender          │
│                                                          │
│ 📈 Escalabilidad                                         │
│    Agrega nuevas entidades sin afectar las existentes    │
│                                                          │
│ 🔌 Flexibilidad                                          │
│    Múltiples adaptadores para el mismo puerto            │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## 📊 Métricas del Proyecto

```
Archivos TypeScript:     24
Líneas de Código:        ~800
Entidades:               2 (Categoría, ModeloDeTraje)
Casos de Uso:            10
Controladores:           2
Puertos:                 3
Adaptadores:             2
Rutas:                   2
Contenedor:              1
```

---

Este diagrama te ayuda a entender cómo todo encaja. 
¡Sigue el patrón para agregar nuevas funcionalidades!
