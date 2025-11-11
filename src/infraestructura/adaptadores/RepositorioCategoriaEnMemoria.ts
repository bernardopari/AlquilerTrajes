// src/infraestructura/adaptadores/RepositorioCategoriaEnMemoria.ts
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class RepositorioCategoriaEnMemoria implements IRepositorioCategoria {
  private categorias: Map<string, Categoria> = new Map();

  async obtener(id: string): Promise<Categoria | null> {
    return this.categorias.get(id) || null;
  }

  async listar(): Promise<Categoria[]> {
    return Array.from(this.categorias.values());
  }

  async guardar(categoria: Categoria): Promise<void> {
    this.categorias.set(categoria.getId(), categoria);
  }

  async actualizar(categoria: Categoria): Promise<void> {
    if (!this.categorias.has(categoria.getId())) {
      throw new Error(`Categoría con ID ${categoria.getId()} no existe`);
    }
    this.categorias.set(categoria.getId(), categoria);
  }

  async eliminar(id: string): Promise<void> {
    if (!this.categorias.has(id)) {
      throw new Error(`Categoría con ID ${id} no existe`);
    }
    this.categorias.delete(id);
  }
}
