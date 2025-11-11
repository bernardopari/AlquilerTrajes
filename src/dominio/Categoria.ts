// src/dominio/Categoria.ts
export class Categoria {
  private id: string;
  private nombre: string;

  constructor(id: string, nombre: string) {
    this.id = id;
    this.nombre = nombre;
  }

  getId(): string {
    return this.id;
  }

  getNombre(): string {
    return this.nombre;
  }

  setNombre(nombre: string): void {
    this.nombre = nombre;
  }

  toJSON() {
    return {
      id: this.id,
      nombre: this.nombre
    };
  }
}
