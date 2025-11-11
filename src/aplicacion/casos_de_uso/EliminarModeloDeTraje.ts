// src/aplicacion/casos_de_uso/EliminarModeloDeTraje.ts
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class EliminarModeloDeTraje {
  constructor(private repositorio: IRepositorioModeloDeTraje) {}

  async ejecutar(id: string): Promise<void> {
    const modelo = await this.repositorio.obtener(id);
    if (!modelo) {
      throw new Error(`Modelo con ID ${id} no encontrado`);
    }
    await this.repositorio.eliminar(id);
  }
}
