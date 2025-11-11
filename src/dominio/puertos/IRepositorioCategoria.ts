// src/infraestructura/puertos/IRepositorioCategoria.ts
import { Categoria } from "../Categoria";

export interface IRepositorioCategoria {
  obtener(id: string): Promise<Categoria | null>;
  listar(): Promise<Categoria[]>;
  guardar(categoria: Categoria): Promise<void>;
  actualizar(categoria: Categoria): Promise<void>;
  eliminar(id: string): Promise<void>;
}
