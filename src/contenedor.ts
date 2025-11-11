// src/contenedor.ts
import { RepositorioCategoriaEnMemoria } from "./infraestructura/adaptadores/RepositorioCategoriaEnMemoria";
import { RepositorioModeloDeTrajeEnMemoria } from "./infraestructura/adaptadores/RepositorioModeloDeTrajeEnMemoria";
import { CrearCategoria } from "./aplicacion/casos_de_uso/CrearCategoria";
import { ObtenerCategoria } from "./aplicacion/casos_de_uso/ObtenerCategoria";
import { ListarCategorias } from "./aplicacion/casos_de_uso/ListarCategorias";
import { EditarCategoria } from "./aplicacion/casos_de_uso/EditarCategoria";
import { EliminarCategoria } from "./aplicacion/casos_de_uso/EliminarCategoria";
import { CrearModeloDeTraje } from "./aplicacion/casos_de_uso/CrearModeloDeTraje";
import { ObtenerModeloDeTraje } from "./aplicacion/casos_de_uso/ObtenerModeloDeTraje";
import { ListarModelos } from "./aplicacion/casos_de_uso/ListarModelos";
import { EditarModeloDeTraje } from "./aplicacion/casos_de_uso/EditarModeloDeTraje";
import { EliminarModeloDeTraje } from "./aplicacion/casos_de_uso/EliminarModeloDeTraje";
import { ControladorCategoria } from "./interfaz/controladores/ControladorCategoria";
import { ControladorModeloDeTraje } from "./interfaz/controladores/ControladorModeloDeTraje";

export class Contenedor {
  private static instancia: Contenedor;
  private repositorioCategoria: RepositorioCategoriaEnMemoria;
  private repositorioModeloDeTraje: RepositorioModeloDeTrajeEnMemoria;
  private crearCategoria: CrearCategoria;
  private obtenerCategoria: ObtenerCategoria;
  private listarCategorias: ListarCategorias;
  private editarCategoria: EditarCategoria;
  private eliminarCategoria: EliminarCategoria;
  private crearModeloDeTraje: CrearModeloDeTraje;
  private obtenerModeloDeTraje: ObtenerModeloDeTraje;
  private listarModelos: ListarModelos;
  private editarModeloDeTraje: EditarModeloDeTraje;
  private eliminarModeloDeTraje: EliminarModeloDeTraje;
  private controladorCategoria: ControladorCategoria;
  private controladorModeloDeTraje: ControladorModeloDeTraje;

  private constructor() {
    // Inicializar repositorios
    this.repositorioCategoria = new RepositorioCategoriaEnMemoria();
    this.repositorioModeloDeTraje = new RepositorioModeloDeTrajeEnMemoria();

    // Inicializar casos de uso de Categoría
    this.crearCategoria = new CrearCategoria(this.repositorioCategoria);
    this.obtenerCategoria = new ObtenerCategoria(this.repositorioCategoria);
    this.listarCategorias = new ListarCategorias(this.repositorioCategoria);
    this.editarCategoria = new EditarCategoria(this.repositorioCategoria);
    this.eliminarCategoria = new EliminarCategoria(this.repositorioCategoria);

    // Inicializar casos de uso de ModeloDeTraje
    this.crearModeloDeTraje = new CrearModeloDeTraje(this.repositorioModeloDeTraje);
    this.obtenerModeloDeTraje = new ObtenerModeloDeTraje(this.repositorioModeloDeTraje);
    this.listarModelos = new ListarModelos(this.repositorioModeloDeTraje);
    this.editarModeloDeTraje = new EditarModeloDeTraje(this.repositorioModeloDeTraje);
    this.eliminarModeloDeTraje = new EliminarModeloDeTraje(this.repositorioModeloDeTraje);

    // Inicializar controladores
    this.controladorCategoria = new ControladorCategoria(
      this.crearCategoria,
      this.obtenerCategoria,
      this.listarCategorias,
      this.editarCategoria,
      this.eliminarCategoria
    );

    this.controladorModeloDeTraje = new ControladorModeloDeTraje(
      this.crearModeloDeTraje,
      this.obtenerModeloDeTraje,
      this.listarModelos,
      this.editarModeloDeTraje,
      this.eliminarModeloDeTraje
    );
  }

  static obtenerInstancia(): Contenedor {
    if (!Contenedor.instancia) {
      Contenedor.instancia = new Contenedor();
    }
    return Contenedor.instancia;
  }

  obtenerControladorCategoria(): ControladorCategoria {
    return this.controladorCategoria;
  }

  obtenerControladorModeloDeTraje(): ControladorModeloDeTraje {
    return this.controladorModeloDeTraje;
  }
}
