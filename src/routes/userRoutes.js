import { Router } from "express";
import {
  listarUsuarios,
  obtenerResumenUsuario,
  registrarEstudiante,
  loginEstudiante,
  obtenerAvanceDocente,
  eliminarEstudianteDocente,
} from "../controllers/userController.js";

const router = Router();

router.get("/usuarios", listarUsuarios);
router.get("/usuarios/:id/resumen", obtenerResumenUsuario);
router.post("/usuarios", registrarEstudiante);

router.post("/estudiantes/registrar", registrarEstudiante);
router.post("/estudiantes/login", loginEstudiante);
router.get("/docente/estudiantes", obtenerAvanceDocente);
router.delete("/docente/estudiantes/:id", eliminarEstudianteDocente);

export default router;
