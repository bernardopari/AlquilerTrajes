// src/aplicacion/casos_de_uso/CrearModeloDeTraje.ts
import { ModeloDeTraje } from "../../dominio/ModeloDeTraje";
import { IRepositorioModeloDeTraje } from "../../dominio/puertos/IRepositorioModeloDeTraje";

export class CrearModeloDeTraje {
  constructor(private repositorio: IRepositorioModeloDeTraje) {}

  async ejecutar(id: string, nombre: string, categoriaId: string): Promise<ModeloDeTraje> {
    const modeloExistente = await this.repositorio.obtener(id);
    if (modeloExistente) {
      throw new Error(`Modelo con ID ${id} ya existe`);
    }

    const modelo = new ModeloDeTraje(id, nombre, categoriaId);
    await this.repositorio.guardar(modelo);
    return modelo;
  }
}
