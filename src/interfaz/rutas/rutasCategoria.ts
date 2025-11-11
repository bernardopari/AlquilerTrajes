// src/interfaz/rutas/rutasCategoria.ts
import { Router, Request, Response } from "express";
import { ControladorCategoria } from "../controladores/ControladorCategoria";

export function crearRutasCategoria(controlador: ControladorCategoria): Router {
  const router = Router();

  router.post("/", (req: Request, res: Response) =>
    controlador.crear(req, res)
  );
  router.get("/:id", (req: Request, res: Response) =>
    controlador.obtener(req, res)
  );
  router.get("/", (req: Request, res: Response) =>
    controlador.listar(req, res)
  );
  router.put("/:id", (req: Request, res: Response) =>
    controlador.editar(req, res)
  );
  router.delete("/:id", (req: Request, res: Response) =>
    controlador.eliminar(req, res)
  );

  return router;
}
