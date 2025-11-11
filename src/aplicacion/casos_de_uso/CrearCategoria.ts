// src/aplicacion/casos_de_uso/CrearCategoria.ts
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class CrearCategoria {
  constructor(private repositorio: IRepositorioCategoria) {}

  async ejecutar(id: string, nombre: string): Promise<Categoria> {
    const categoriaExistente = await this.repositorio.obtener(id);
    if (categoriaExistente) {
      throw new Error(`Categoría con ID ${id} ya existe`);
    }

    const categoria = new Categoria(id, nombre);
    await this.repositorio.guardar(categoria);
    return categoria;
  }
}
