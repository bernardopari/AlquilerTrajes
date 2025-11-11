# 📖 Guía de Desarrollo - Alquiler de Trajes Backend

## 🎯 Objetivo de la Arquitectura

La arquitectura hexagonal (también conocida como arquitectura de puertos y adaptadores) permite:
- **Independencia de frameworks**: Cambiar Express por Fastify sin afectar el negocio
- **Testabilidad**: Cada capa es testeable de forma aislada
- **Mantenibilidad**: Código organizado y fácil de entender
- **Escalabilidad**: Fácil agregar nuevas funcionalidades

## 🏗️ Cómo Agregar una Nueva Entidad

Supongamos que queremos agregar la entidad **Traje** (instancia específica de un modelo):

### 1. Crear la entidad en el dominio

`src/dominio/Traje.ts`:
```typescript
export class Traje {
  private id: string;
  private modeloId: string;
  private talla: string;
  private disponible: boolean;

  constructor(id: string, modeloId: string, talla: string) {
    this.id = id;
    this.modeloId = modeloId;
    this.talla = talla;
    this.disponible = true;
  }

  getId(): string { return this.id; }
  getModeloId(): string { return this.modeloId; }
  getTalla(): string { return this.talla; }
  isDisponible(): boolean { return this.disponible; }
  
  marcarComoAlquilado(): void { this.disponible = false; }
  marcarComoDisponible(): void { this.disponible = true; }

  toJSON() {
    return {
      id: this.id,
      modeloId: this.modeloId,
      talla: this.talla,
      disponible: this.disponible
    };
  }
}
```

### 2. Crear el puerto (interfaz del repositorio)

`src/infraestructura/puertos/IRepositorioTraje.ts`:
```typescript
import { Traje } from "../../dominio/Traje";

export interface IRepositorioTraje {
  obtener(id: string): Promise<Traje | null>;
  listarPorModelo(modeloId: string): Promise<Traje[]>;
  guardar(traje: Traje): Promise<void>;
  actualizar(traje: Traje): Promise<void>;
  eliminar(id: string): Promise<void>;
}
```

### 3. Crear un adaptador (implementación)

`src/infraestructura/adaptadores/RepositorioTrajeEnMemoria.ts`:
```typescript
import { Traje } from "../../dominio/Traje";
import { IRepositorioTraje } from "../puertos/IRepositorioTraje";

export class RepositorioTrajeEnMemoria implements IRepositorioTraje {
  private trajes: Map<string, Traje> = new Map();

  async obtener(id: string): Promise<Traje | null> {
    return this.trajes.get(id) || null;
  }

  async listarPorModelo(modeloId: string): Promise<Traje[]> {
    return Array.from(this.trajes.values())
      .filter(traje => traje.getModeloId() === modeloId);
  }

  async guardar(traje: Traje): Promise<void> {
    this.trajes.set(traje.getId(), traje);
  }

  async actualizar(traje: Traje): Promise<void> {
    if (!this.trajes.has(traje.getId())) {
      throw new Error(`Traje con ID ${traje.getId()} no existe`);
    }
    this.trajes.set(traje.getId(), traje);
  }

  async eliminar(id: string): Promise<void> {
    if (!this.trajes.has(id)) {
      throw new Error(`Traje con ID ${id} no existe`);
    }
    this.trajes.delete(id);
  }
}
```

### 4. Crear los casos de uso

`src/aplicacion/casos_de_uso/CrearTraje.ts`:
```typescript
import { Traje } from "../../dominio/Traje";
import { IRepositorioTraje } from "../../infraestructura/puertos/IRepositorioTraje";

export class CrearTraje {
  constructor(private repositorio: IRepositorioTraje) {}

  async ejecutar(id: string, modeloId: string, talla: string): Promise<Traje> {
    const trajeExistente = await this.repositorio.obtener(id);
    if (trajeExistente) {
      throw new Error(`Traje con ID ${id} ya existe`);
    }

    const traje = new Traje(id, modeloId, talla);
    await this.repositorio.guardar(traje);
    return traje;
  }
}
```

### 5. Crear el controlador

`src/interfaz/controladores/ControladorTraje.ts`:
```typescript
import { Request, Response } from "express";
import { CrearTraje } from "../../aplicacion/casos_de_uso/CrearTraje";
// ... importar otros casos de uso

export class ControladorTraje {
  constructor(
    private crearTraje: CrearTraje
    // ... otros casos de uso
  ) {}

  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { id, modeloId, talla } = req.body;

      if (!id || !modeloId || !talla) {
        res.status(400).json({ 
          error: "ID, modeloId y talla son requeridos" 
        });
        return;
      }

      const traje = await this.crearTraje.ejecutar(id, modeloId, talla);
      res.status(201).json(traje.toJSON());
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ... otros métodos
}
```

### 6. Crear las rutas

`src/interfaz/rutas/rutasTraje.ts`:
```typescript
import { Router, Request, Response } from "express";
import { ControladorTraje } from "../controladores/ControladorTraje";

export function crearRutasTraje(controlador: ControladorTraje): Router {
  const router = Router();

  router.post("/", (req: Request, res: Response) => 
    controlador.crear(req, res)
  );
  // ... otras rutas

  return router;
}
```

### 7. Actualizar el contenedor

En `src/contenedor.ts`, agregar:
```typescript
import { RepositorioTrajeEnMemoria } from "./infraestructura/adaptadores/RepositorioTrajeEnMemoria";
import { CrearTraje } from "./aplicacion/casos_de_uso/CrearTraje";
import { ControladorTraje } from "./interfaz/controladores/ControladorTraje";

export class Contenedor {
  private repositorioTraje: RepositorioTrajeEnMemoria;
  private crearTraje: CrearTraje;
  private controladorTraje: ControladorTraje;

  private constructor() {
    // ...
    this.repositorioTraje = new RepositorioTrajeEnMemoria();
    this.crearTraje = new CrearTraje(this.repositorioTraje);
    this.controladorTraje = new ControladorTraje(this.crearTraje);
  }

  obtenerControladorTraje(): ControladorTraje {
    return this.controladorTraje;
  }
}
```

### 8. Registrar las rutas en main.ts

```typescript
const controladorTraje = contenedor.obtenerControladorTraje();
app.use("/api/trajes", crearRutasTraje(controladorTraje));
```

## 🔄 Flujo de una Solicitud HTTP

```
1. Cliente HTTP
   ↓
2. Express Route (rutasCategoria.ts)
   ↓
3. Controlador (ControladorCategoria)
   ↓
4. Caso de Uso (CrearCategoria)
   ↓
5. Dominio (Categoria entity)
   ↓
6. Puerto (IRepositorioCategoria)
   ↓
7. Adaptador (RepositorioCategoriaEnMemoria)
   ↓
8. Respuesta
```

## 🧪 Testing (Próxima Mejora)

Para agregar tests unitarios:

```typescript
// test/aplicacion/CrearCategoria.test.ts
import { CrearCategoria } from "../../src/aplicacion/casos_de_uso/CrearCategoria";
import { RepositorioCategoriaEnMemoria } from "../../src/infraestructura/adaptadores/RepositorioCategoriaEnMemoria";

describe("CrearCategoria", () => {
  let casoDeUso: CrearCategoria;
  let repositorio: RepositorioCategoriaEnMemoria;

  beforeEach(() => {
    repositorio = new RepositorioCategoriaEnMemoria();
    casoDeUso = new CrearCategoria(repositorio);
  });

  it("debe crear una categoría exitosamente", async () => {
    const categoria = await casoDeUso.ejecutar("cat-001", "Formal");
    expect(categoria.getId()).toBe("cat-001");
    expect(categoria.getNombre()).toBe("Formal");
  });

  it("debe lanzar error si la categoría ya existe", async () => {
    await casoDeUso.ejecutar("cat-001", "Formal");
    await expect(casoDeUso.ejecutar("cat-001", "Casual")).rejects.toThrow();
  });
});
```

## 🗄️ Integración con Base de Datos

Para cambiar de repositorio en memoria a una base de datos real:

1. Crear un nuevo adaptador que implemente el puerto
2. Reemplazar en el contenedor:

```typescript
// Antes (en memoria)
this.repositorioCategoria = new RepositorioCategoriaEnMemoria();

// Después (con MySQL)
this.repositorioCategoria = new RepositorioCategoriaMySQL(conexion);
```

La lógica de negocio **NO cambia**, solo el adaptador.

## 📚 Referencias

- **Arquitectura Hexagonal**: https://alistair.cockburn.us/hexagonal-architecture/
- **Clean Code**: Robert C. Martin
- **Domain-Driven Design**: Eric Evans

## ✅ Checklist para Nueva Funcionalidad

- [ ] Crear entidad en dominio
- [ ] Crear puerto (interfaz)
- [ ] Crear adaptador(es)
- [ ] Crear casos de uso
- [ ] Crear controlador
- [ ] Crear rutas
- [ ] Actualizar contenedor
- [ ] Actualizar main.ts
- [ ] Compilar y probar
- [ ] Escribir tests
- [ ] Documentar en README
