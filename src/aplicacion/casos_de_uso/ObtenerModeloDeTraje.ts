// src/aplicacion/casos_de_uso/ObtenerModeloDeTraje.ts
import { ModeloDeTraje } from "../../dominio/ModeloDeTraje";
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class ObtenerModeloDeTraje {
  constructor(private repositorio: IRepositorioModeloDeTraje) {}

  async ejecutar(id: string): Promise<ModeloDeTraje> {
    const modelo = await this.repositorio.obtener(id);
    if (!modelo) {
      throw new Error(`Modelo con ID ${id} no encontrado`);
    }
    return modelo;
  }
}
