// src/dominio/ModeloDeTraje.ts
export class ModeloDeTraje {
  private id: string;
  private nombre: string;
  private categoriaId: string;

  constructor(id: string, nombre: string, categoriaId: string) {
    this.id = id;
    this.nombre = nombre;
    this.categoriaId = categoriaId;
  }

  getId(): string {
    return this.id;
  }

  getNombre(): string {
    return this.nombre;
  }

  getCategoriaId(): string {
    return this.categoriaId;
  }

  setNombre(nombre: string): void {
    this.nombre = nombre;
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre,
      categoriaId: this.categoriaId
    };
  }
}
