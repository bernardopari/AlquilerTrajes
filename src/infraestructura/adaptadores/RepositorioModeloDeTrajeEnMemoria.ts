// src/infraestructura/adaptadores/RepositorioModeloDeTrajeEnMemoria.ts
import { ModeloDeTraje } from "../../dominio/ModeloDeTraje";
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class RepositorioModeloDeTrajeEnMemoria implements IRepositorioModeloDeTraje {
  private modelos: Map<string, ModeloDeTraje> = new Map();

  async obtener(id: string): Promise<ModeloDeTraje | null> {
    return this.modelos.get(id) || null;
  }

  async listarPorCategoria(categoriaId: string): Promise<ModeloDeTraje[]> {
    return Array.from(this.modelos.values()).filter(
      modelo => modelo.getCategoriaId() === categoriaId
    );
  }

  async guardar(modelo: ModeloDeTraje): Promise<void> {
    this.modelos.set(modelo.getId(), modelo);
  }

  async actualizar(modelo: ModeloDeTraje): Promise<void> {
    if (!this.modelos.has(modelo.getId())) {
      throw new Error(`Modelo con ID ${modelo.getId()} no existe`);
    }
    this.modelos.set(modelo.getId(), modelo);
  }

  async eliminar(id: string): Promise<void> {
    if (!this.modelos.has(id)) {
      throw new Error(`Modelo con ID ${id} no existe`);
    }
    this.modelos.delete(id);
  }
}
