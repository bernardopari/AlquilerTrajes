# 🗄️ Integración con Base de Datos

Este documento muestra cómo integrar tu backend con una base de datos real.

## 🚀 Opción 1: MySQL con Sequelize

### Instalación

```bash
npm install mysql2 sequelize
npm install --save-dev @types/sequelize
```

### Crear adaptador

`src/infraestructura/adaptadores/RepositorioCategoriaMySQL.ts`:

```typescript
import { Sequelize, DataTypes, Model } from "sequelize";
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../puertos/IRepositorioCategoria";

interface CategoriaModel extends Model {
  id: string;
  nombre: string;
}

export class RepositorioCategoriaMySQL implements IRepositorioCategoria {
  private sequelize: Sequelize;
  private CategoriaModel: any;

  constructor(conexion: Sequelize) {
    this.sequelize = conexion;
    
    this.CategoriaModel = this.sequelize.define("categoria", {
      id: {
        type: DataTypes.STRING,
        primaryKey: true
      },
      nombre: {
        type: DataTypes.STRING,
        allowNull: false
      }
    });
  }

  async obtener(id: string): Promise<Categoria | null> {
    const registro = await this.CategoriaModel.findByPk(id);
    if (!registro) return null;
    return new Categoria(registro.id, registro.nombre);
  }

  async listar(): Promise<Categoria[]> {
    const registros = await this.CategoriaModel.findAll();
    return registros.map((r: any) => new Categoria(r.id, r.nombre));
  }

  async guardar(categoria: Categoria): Promise<void> {
    await this.CategoriaModel.create({
      id: categoria.getId(),
      nombre: categoria.getNombre()
    });
  }

  async actualizar(categoria: Categoria): Promise<void> {
    await this.CategoriaModel.update(
      { nombre: categoria.getNombre() },
      { where: { id: categoria.getId() } }
    );
  }

  async eliminar(id: string): Promise<void> {
    await this.CategoriaModel.destroy({ where: { id } });
  }
}
```

### Configurar en el contenedor

`src/contenedor.ts`:

```typescript
import { Sequelize } from "sequelize";
import { RepositorioCategoriaMySQL } from "./infraestructura/adaptadores/RepositorioCategoriaMySQL";

const sequelize = new Sequelize({
  dialect: "mysql",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "alquiler_trajes"
});

export class Contenedor {
  private constructor() {
    // Reemplazar el repositorio en memoria
    this.repositorioCategoria = new RepositorioCategoriaMySQL(sequelize);
    // ...
  }
}
```

### Variables de entorno

`.env`:
```
NODE_ENV=production
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password
DB_NAME=alquiler_trajes
```

---

## 🚀 Opción 2: PostgreSQL con Prisma

### Instalación

```bash
npm install @prisma/client
npm install --save-dev prisma
npx prisma init
```

### Schema de Prisma

`prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Categoria {
  id    String  @id
  nombre String

  @@map("categorias")
}

model ModeloDeTraje {
  id         String @id
  nombre     String
  categoriaId String

  @@map("modelos_de_traje")
}
```

### Crear adaptador

`src/infraestructura/adaptadores/RepositorioCategoriaPrisma.ts`:

```typescript
import { PrismaClient } from "@prisma/client";
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../puertos/IRepositorioCategoria";

export class RepositorioCategoriaPrisma implements IRepositorioCategoria {
  constructor(private prisma: PrismaClient) {}

  async obtener(id: string): Promise<Categoria | null> {
    const registro = await this.prisma.categoria.findUnique({
      where: { id }
    });
    if (!registro) return null;
    return new Categoria(registro.id, registro.nombre);
  }

  async listar(): Promise<Categoria[]> {
    const registros = await this.prisma.categoria.findMany();
    return registros.map(r => new Categoria(r.id, r.nombre));
  }

  async guardar(categoria: Categoria): Promise<void> {
    await this.prisma.categoria.create({
      data: {
        id: categoria.getId(),
        nombre: categoria.getNombre()
      }
    });
  }

  async actualizar(categoria: Categoria): Promise<void> {
    await this.prisma.categoria.update({
      where: { id: categoria.getId() },
      data: { nombre: categoria.getNombre() }
    });
  }

  async eliminar(id: string): Promise<void> {
    await this.prisma.categoria.delete({ where: { id } });
  }
}
```

### Configurar en el contenedor

`src/contenedor.ts`:

```typescript
import { PrismaClient } from "@prisma/client";
import { RepositorioCategoriaPrisma } from "./infraestructura/adaptadores/RepositorioCategoriaPrisma";

const prisma = new PrismaClient();

export class Contenedor {
  private constructor() {
    this.repositorioCategoria = new RepositorioCategoriaPrisma(prisma);
    // ...
  }
}
```

### Variables de entorno

`.env`:
```
DATABASE_URL="postgresql://user:password@localhost:5432/alquiler_trajes"
```

### Migraciones

```bash
npx prisma migrate dev --name init
```

---

## 🚀 Opción 3: MongoDB con Mongoose

### Instalación

```bash
npm install mongoose
npm install --save-dev @types/mongoose
```

### Crear adaptador

`src/infraestructura/adaptadores/RepositorioCategoriaMongoDB.ts`:

```typescript
import { Model, Schema, connect } from "mongoose";
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../puertos/IRepositorioCategoria";

const categoriaSchema = new Schema({
  id: { type: String, required: true, unique: true },
  nombre: { type: String, required: true }
});

const CategoriaModel = Model.compilation("Categoria", categoriaSchema);

export class RepositorioCategoriaMongoose implements IRepositorioCategoria {
  constructor() {
    connect(process.env.MONGODB_URI || "mongodb://localhost:27017/alquiler_trajes");
  }

  async obtener(id: string): Promise<Categoria | null> {
    const registro = await CategoriaModel.findOne({ id });
    if (!registro) return null;
    return new Categoria(registro.id, registro.nombre);
  }

  async listar(): Promise<Categoria[]> {
    const registros = await CategoriaModel.find();
    return registros.map(r => new Categoria(r.id, r.nombre));
  }

  async guardar(categoria: Categoria): Promise<void> {
    const nuevaCategoria = new CategoriaModel({
      id: categoria.getId(),
      nombre: categoria.getNombre()
    });
    await nuevaCategoria.save();
  }

  async actualizar(categoria: Categoria): Promise<void> {
    await CategoriaModel.updateOne(
      { id: categoria.getId() },
      { nombre: categoria.getNombre() }
    );
  }

  async eliminar(id: string): Promise<void> {
    await CategoriaModel.deleteOne({ id });
  }
}
```

---

## ✅ Ventajas de la Arquitectura Hexagonal

Al separar la lógica de negocio del acceso a datos:

✓ Cambiar de MySQL a PostgreSQL sin modificar la lógica de casos de uso  
✓ Cambiar de Sequelize a Prisma sin afectar el dominio  
✓ Usar en memoria para tests y base de datos real para producción  
✓ Testear la lógica sin una base de datos  

## 🧪 Testing con Mock

```typescript
// test/mock/RepositorioCategoriaEnMemoria.ts
export class RepositorioCategoriaEnMemoria implements IRepositorioCategoria {
  // Perfecto para tests
}

// test/aplicacion/CrearCategoria.test.ts
const repositorio = new RepositorioCategoriaEnMemoria();
const casoDeUso = new CrearCategoria(repositorio);
const resultado = await casoDeUso.ejecutar("cat-001", "Formal");
expect(resultado.getNombre()).toBe("Formal");
```

---

## 📚 Recursos

- **Sequelize**: https://sequelize.org/
- **Prisma**: https://www.prisma.io/
- **Mongoose**: https://mongoosejs.com/
- **Clean Architecture**: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
