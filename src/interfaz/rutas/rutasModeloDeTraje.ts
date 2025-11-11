// src/interfaz/rutas/rutasModeloDeTraje.ts
import { Router, Request, Response } from "express";
import { ControladorModeloDeTraje } from "../controladores/ControladorModeloDeTraje";

export function crearRutasModeloDeTraje(controlador: ControladorModeloDeTraje): Router {
  const router = Router();

  router.post("/", (req: Request, res: Response) =>
    controlador.crear(req, res)
  );
  router.get("/:id", (req: Request, res: Response) =>
    controlador.obtener(req, res)
  );
  router.get("/categoria/:categoriaId", (req: Request, res: Response) =>
    controlador.listarPorCategoria(req, res)
  );
  router.put("/:id", (req: Request, res: Response) =>
    controlador.editar(req, res)
  );
  router.delete("/:id", (req: Request, res: Response) =>
    controlador.eliminar(req, res)
  );

  return router;
}
