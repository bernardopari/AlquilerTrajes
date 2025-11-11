// src/main.ts
import express from "express";
import { Contenedor } from "./contenedor";
import { crearRutasCategoria } from "./interfaz/rutas/rutasCategoria";
import { crearRutasModeloDeTraje } from "./interfaz/rutas/rutasModeloDeTraje";

const app = express();
const puerto = 3000;

// Middleware
app.use(express.json());

// Obtener contenedor
const contenedor = Contenedor.obtenerInstancia();
const controladorCategoria = contenedor.obtenerControladorCategoria();
const controladorModeloDeTraje = contenedor.obtenerControladorModeloDeTraje();

// Rutas
app.use("/api/categorias", crearRutasCategoria(controladorCategoria));
app.use("/api/modelos", crearRutasModeloDeTraje(controladorModeloDeTraje));

// Ruta de salud
app.get("/health", (req: express.Request, res: express.Response) => {
  res.json({ status: "OK" });
});

// Iniciar servidor
app.listen(puerto, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${puerto}`);
  console.log(`📝 Rutas disponibles:`);
  console.log(`   CATEGORÍAS:`);
  console.log(`   - POST   /api/categorias`);
  console.log(`   - GET    /api/categorias`);
  console.log(`   - GET    /api/categorias/:id`);
  console.log(`   - PUT    /api/categorias/:id`);
  console.log(`   - DELETE /api/categorias/:id`);
  console.log(`   MODELOS DE TRAJE:`);
  console.log(`   - POST   /api/modelos`);
  console.log(`   - GET    /api/modelos/:id`);
  console.log(`   - GET    /api/modelos/categoria/:categoriaId`);
  console.log(`   - PUT    /api/modelos/:id`);
  console.log(`   - DELETE /api/modelos/:id`);
});
