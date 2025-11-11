// src/aplicacion/casos_de_uso/ObtenerCategoria.ts
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class ObtenerCategoria {
  constructor(private repositorio: IRepositorioCategoria) {}

  async ejecutar(id: string): Promise<Categoria> {
    const categoria = await this.repositorio.obtener(id);
    if (!categoria) {
      throw new Error(`Categoría con ID ${id} no encontrada`);
    }
    return categoria;
  }
}
