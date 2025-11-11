// src/infraestructura/puertos/IRepositorioCatalogo.ts
import { Catalogo } from "../Catalogo";

export interface IRepositorioCatalogo {
  obtener(id: string): Promise<Catalogo | null>;
  listar(): Promise<Catalogo[]>;
  guardar(catalogo: Catalogo): Promise<void>;
  actualizar(catalogo: Catalogo): Promise<void>;
  eliminar(id: string): Promise<void>;
}
