// src/aplicacion/casos_de_uso/ListarModelos.ts
import { ModeloDeTraje } from "../../dominio/ModeloDeTraje";
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class ListarModelos {
  constructor(private repositorio: IRepositorioModeloDeTraje) {}

  async ejecutar(categoriaId?: string): Promise<ModeloDeTraje[]> {
    if (categoriaId) {
      return await this.repositorio.listarPorCategoria(categoriaId);
    }
    return [];
  }
}
