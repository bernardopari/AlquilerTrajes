// src/aplicacion/casos_de_uso/EditarCategoria.ts
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class EditarCategoria {
  constructor(private repositorio: IRepositorioCategoria) {}

  async ejecutar(id: string, nuevoNombre: string): Promise<Categoria> {
    const categoria = await this.repositorio.obtener(id);
    if (!categoria) {
      throw new Error(`Categoría con ID ${id} no encontrada`);
    }

    categoria.setNombre(nuevoNombre);
    await this.repositorio.actualizar(categoria);
    return categoria;
  }
}
