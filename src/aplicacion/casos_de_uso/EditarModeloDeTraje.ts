// src/aplicacion/casos_de_uso/EditarModeloDeTraje.ts
import { ModeloDeTraje } from "../../dominio/ModeloDeTraje";
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class EditarModeloDeTraje {
  constructor(private repositorio: IRepositorioModeloDeTraje) {}

  async ejecutar(id: string, nuevoNombre: string): Promise<ModeloDeTraje> {
    const modelo = await this.repositorio.obtener(id);
    if (!modelo) {
      throw new Error(`Modelo con ID ${id} no encontrado`);
    }

    modelo.setNombre(nuevoNombre);
    await this.repositorio.actualizar(modelo);
    return modelo;
  }
}
