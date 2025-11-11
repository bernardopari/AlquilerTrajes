// src/interfaz/controladores/ControladorModeloDeTraje.ts
import { Request, Response } from "express";
import { CrearModeloDeTraje } from "../../aplicacion/casos_de_uso/CrearModeloDeTraje";
import { ObtenerModeloDeTraje } from "../../aplicacion/casos_de_uso/ObtenerModeloDeTraje";
import { ListarModelos } from "../../aplicacion/casos_de_uso/ListarModelos";
import { EditarModeloDeTraje } from "../../aplicacion/casos_de_uso/EditarModeloDeTraje";
import { EliminarModeloDeTraje } from "../../aplicacion/casos_de_uso/EliminarModeloDeTraje";

export class ControladorModeloDeTraje {
  constructor(
    private crearModelo: CrearModeloDeTraje,
    private obtenerModelo: ObtenerModeloDeTraje,
    private listarModelos: ListarModelos,
    private editarModelo: EditarModeloDeTraje,
    private eliminarModelo: EliminarModeloDeTraje
  ) {}

  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { id, nombre, categoriaId } = req.body;

      if (!id || !nombre || !categoriaId) {
        res.status(400).json({ 
          error: "ID, nombre y categoriaId son requeridos" 
        });
        return;
      }

      const modelo = await this.crearModelo.ejecutar(id, nombre, categoriaId);
      res.status(201).json(modelo.toJSON());
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async obtener(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const modelo = await this.obtenerModelo.ejecutar(id);
      res.status(200).json(modelo.toJSON());
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async listarPorCategoria(req: Request, res: Response): Promise<void> {
    try {
      const { categoriaId } = req.params;
      const modelos = await this.listarModelos.ejecutar(categoriaId);
      res.status(200).json(modelos.map(m => m.toJSON()));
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

      const modelo = await this.editarModelo.ejecutar(id, nombre);
      res.status(200).json(modelo.toJSON());
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }

  async eliminar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.eliminarModelo.ejecutar(id);
      res.status(204).send();
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  }
}
