import { Router } from "express";
import {
  listarModulos,
  obtenerModuloPorSlug,
  actualizarProgresoLeccion,
  obtenerQuiz,
  responderPregunta,
  listarFlashcards,
  repasarFlashcard,
  listarSimulaciones,
  guardarSimulacion,
  eliminarSimulacion,
  buscarEnTutor,
} from "../controllers/studyController.js";

const router = Router();

router.get("/modulos", listarModulos);
router.get("/modulos/:slug", obtenerModuloPorSlug);
router.post("/progreso/leccion", actualizarProgresoLeccion);

router.get("/quiz", obtenerQuiz);
router.post("/quiz/responder", responderPregunta);

router.get("/flashcards", listarFlashcards);
router.post("/flashcards/repasar", repasarFlashcard);

router.get("/simulaciones", listarSimulaciones);
router.post("/simulaciones", guardarSimulacion);
router.delete("/simulaciones/:id", eliminarSimulacion);

router.get("/tutor/buscar", buscarEnTutor);

export default router;
