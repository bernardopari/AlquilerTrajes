// src/infraestructura/puertos/IRepositorioModeloDeTraje.ts
import { ModeloDeTraje } from "../ModeloDeTraje";

export interface IRepositorioModeloDeTraje {
  obtener(id: string): Promise<ModeloDeTraje | null>;
  listarPorCategoria(categoriaId: string): Promise<ModeloDeTraje[]>;
  guardar(modelo: ModeloDeTraje): Promise<void>;
  actualizar(modelo: ModeloDeTraje): Promise<void>;
  eliminar(id: string): Promise<void>;
}
