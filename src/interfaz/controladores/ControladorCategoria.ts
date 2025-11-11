// src/interfaz/controladores/ControladorCategoria.ts
import { Request, Response } from "express";
import { CrearCategoria } from "../../aplicacion/casos_de_uso/CrearCategoria";
import { ObtenerCategoria } from "../../aplicacion/casos_de_uso/ObtenerCategoria";
import { ListarCategorias } from "../../aplicacion/casos_de_uso/ListarCategorias";
import { EditarCategoria } from "../../aplicacion/casos_de_uso/EditarCategoria";
import { EliminarCategoria } from "../../aplicacion/casos_de_uso/EliminarCategoria";

export class ControladorCategoria {
  constructor(
    private crearCategoria: CrearCategoria,
    private obtenerCategoria: ObtenerCategoria,
    private listarCategorias: ListarCategorias,
    private editarCategoria: EditarCategoria,
    private eliminarCategoria: EliminarCategoria
  ) {}

  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { id, nombre } = req.body;

      if (!id || !nombre) {
        res.status(400).json({ error: "ID y nombre son requeridos" });
        return;
      }

      const categoria = await this.crearCategoria.ejecutar(id, nombre);
      res.status(201).json(categoria.toJSON());
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async obtener(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const categoria = await this.obtenerCategoria.ejecutar(id);
      res.status(200).json(categoria.toJSON());
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async listar(req: Request, res: Response): Promise<void> {
    try {
      const categorias = await this.listarCategorias.ejecutar();
      res.status(200).json(categorias.map(c => c.toJSON()));
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  async editar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { nombre } = req.body;

      if (!nombre) {
        res.status(400).json({ error: "Nombre es requerido" });
        return;
      }

      const categoria = await this.editarCategoria.ejecutar(id, nombre);
      res.status(200).json(categoria.toJSON());
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async eliminar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.eliminarCategoria.ejecutar(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
