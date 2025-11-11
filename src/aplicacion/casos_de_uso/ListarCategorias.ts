// src/aplicacion/casos_de_uso/ListarCategorias.ts
import { Categoria } from "../../dominio/Categoria";
import { IRepositorioCategoria } from "../../dominio/puertos/IRepositorioCategoria";

export class ListarCategorias {
  constructor(private repositorio: IRepositorioCategoria) {}

  async ejecutar(): Promise<Categoria[]> {
    return await this.repositorio.listar();
  }
}
