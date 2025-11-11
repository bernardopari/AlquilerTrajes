// src/aplicacion/casos_de_uso/EliminarCategoria.ts
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class EliminarCategoria {
  constructor(private repositorio: IRepositorioCategoria) {}

  async ejecutar(id: string): Promise<void> {
    const categoria = await this.repositorio.obtener(id);
    if (!categoria) {
      throw new Error(`Categoría con ID ${id} no encontrada`);
    }
    await this.repositorio.eliminar(id);
  }
}
