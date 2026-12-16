import prisma from "../lib/prisma.js";
import { awardXp } from "./userController.js";
import { generarPreguntasDinamicas } from "../services/dynamicQuestionGenerator.js";

export const listarModulos = async (req, res) => {
  try {
    const usuarioId = req.query.usuarioId ? Number(req.query.usuarioId) : null;

    const modulos = await prisma.modulo.findMany({
      orderBy: { orden: "asc" },
      include: {
        lecciones: {
          orderBy: { orden: "asc" },
          select: { id: true, orden: true, titulo: true, resumen: true, simuladorTipo: true },
        },
        _count: {
          select: { preguntas: true, flashcards: true, lecciones: true },
        },
      },
    });

    let progresosMap = new Map();
    if (usuarioId) {
      const progresos = await prisma.progresoLeccion.findMany({
        where: { usuarioId },
      });
      progresosMap = new Map(progresos.map((p) => [p.leccionId, p]));
    }

    const enriched = modulos.map((m) => {
      const completadas = m.lecciones.filter((l) => progresosMap.get(l.id)?.completado).length;
      const total = m.lecciones.length;
      return {
        ...m,
        progreso: {
          completadas,
          total,
          porcentaje: total ? Math.round((completadas / total) * 100) : 0,
        },
      };
    });

    res.json(enriched);
  } catch (error) {
    console.error("Error al listar módulos:", error);
    res.status(500).json({ error: "Error al cargar los módulos" });
  }
};

export const obtenerModuloPorSlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const usuarioId = req.query.usuarioId ? Number(req.query.usuarioId) : null;

    const modulo = await prisma.modulo.findUnique({
      where: { slug },
      include: {
        lecciones: { orderBy: { orden: "asc" } },
        flashcards: true,
        preguntas: true,
      },
    });

    if (!modulo) {
      return res.status(404).json({ error: "Módulo no encontrado" });
    }

    let progresosMap = new Map();
    if (usuarioId) {
      const ids = modulo.lecciones.map((l) => l.id);
      const progresos = await prisma.progresoLeccion.findMany({
        where: { usuarioId, leccionId: { in: ids } },
      });
      progresosMap = new Map(progresos.map((p) => [p.leccionId, p]));
    }

    const lecciones = modulo.lecciones.map((l) => {
      const prog = progresosMap.get(l.id);
      return {
        id: l.id,
        orden: l.orden,
        titulo: l.titulo,
        resumen: l.resumen,
        simuladorTipo: l.simuladorTipo,
        simuladorPreset: l.simuladorPreset,
        contenido: JSON.parse(l.contenidoJson),
        completado: prog?.completado ?? false,
        notas: prog?.notas ?? "",
      };
    });

    res.json({
      ...modulo,
      lecciones,
      preguntas: modulo.preguntas.map((p) => ({
        ...p,
        opciones: JSON.parse(p.opcionesJson),
      })),
    });
  } catch (error) {
    console.error("Error al obtener módulo:", error);
    res.status(500).json({ error: "Error al obtener detalle del módulo" });
  }
};

export const actualizarProgresoLeccion = async (req, res) => {
  try {
    const { usuarioId, leccionId, completado, notas } = req.body;
    if (!usuarioId || !leccionId) {
      return res.status(400).json({ error: "usuarioId y leccionId son obligatorios" });
    }

    const prev = await prisma.progresoLeccion.findUnique({
      where: { usuarioId_leccionId: { usuarioId: Number(usuarioId), leccionId: Number(leccionId) } },
    });

    const dataUpdate = { actualizadoEn: new Date() };
    if (typeof completado === "boolean") dataUpdate.completado = completado;
    if (typeof notas === "string") dataUpdate.notas = notas;

    const progreso = await prisma.progresoLeccion.upsert({
      where: { usuarioId_leccionId: { usuarioId: Number(usuarioId), leccionId: Number(leccionId) } },
      update: dataUpdate,
      create: {
        usuarioId: Number(usuarioId),
        leccionId: Number(leccionId),
        completado: Boolean(completado),
        notas: typeof notas === "string" ? notas : "",
      },
    });

    let usuarioActualizado = null;
    let xpGanado = 0;
    if (completado === true && !prev?.completado) {
      xpGanado = 25;
      usuarioActualizado = await awardXp(Number(usuarioId), xpGanado);
    }

    res.json({ progreso, xpGanado, usuario: usuarioActualizado });
  } catch (error) {
    console.error("Error al actualizar progreso:", error);
    res.status(500).json({ error: "Error al guardar progreso de lección" });
  }
};

export const obtenerQuiz = async (req, res) => {
  try {
    const { moduloSlug, dificultad, incluirDinamicas = "true", limite = "10" } = req.query;

    const where = {};
    let moduloObj = null;
    if (moduloSlug && moduloSlug !== "todos") {
      moduloObj = await prisma.modulo.findUnique({ where: { slug: String(moduloSlug) } });
      if (moduloObj) where.moduloId = moduloObj.id;
    }
    if (dificultad && dificultad !== "todas") {
      where.dificultad = String(dificultad);
    }

    const preguntasDb = await prisma.pregunta.findMany({
      where,
      include: { modulo: { select: { slug: true, titulo: true, icono: true } } },
    });

    const formatedDb = preguntasDb.map((p) => ({
      id: p.id,
      esDinamica: false,
      moduloId: p.moduloId,
      moduloSlug: p.modulo.slug,
      moduloTitulo: p.modulo.titulo,
      moduloIcono: p.modulo.icono,
      tipo: p.tipo,
      dificultad: p.dificultad,
      enunciado: p.enunciado,
      opciones: JSON.parse(p.opcionesJson),
      respuestaCorrecta: p.respuestaCorrecta,
      explicacion: p.explicacion,
      formulaRelacionada: p.formulaRelacionada,
    }));

    let dinamicas = [];
    if (incluirDinamicas === "true") {
      dinamicas = generarPreguntasDinamicas(
        moduloSlug && moduloSlug !== "todos" ? 2 : 4,
        moduloSlug && moduloSlug !== "todos" ? String(moduloSlug) : null
      );
    }

    const combined = [...formatedDb, ...dinamicas]
      .sort(() => Math.random() - 0.5)
      .slice(0, Number(limite));

    res.json(combined);
  } catch (error) {
    console.error("Error al obtener quiz:", error);
    res.status(500).json({ error: "Error al generar cuestionario" });
  }
};

export const responderPregunta = async (req, res) => {
  try {
    const { usuarioId, preguntaId, moduloSlug, moduloId, esCorrecta, respuestaUsuario } = req.body;
    if (!usuarioId || typeof esCorrecta !== "boolean") {
      return res.status(400).json({ error: "Datos incompletos para registrar respuesta" });
    }

    let resolvedModuloId = moduloId ? Number(moduloId) : 0;
    if (!resolvedModuloId && moduloSlug) {
      const m = await prisma.modulo.findUnique({ where: { slug: String(moduloSlug) } });
      if (m) resolvedModuloId = m.id;
    }

    const xpGanado = esCorrecta ? 15 : 3; // Incluso intentar da +3 XP de práctica
    const intento = await prisma.intentoQuiz.create({
      data: {
        usuarioId: Number(usuarioId),
        preguntaId: typeof preguntaId === "number" ? preguntaId : null,
        moduloId: resolvedModuloId,
        esCorrecta,
        respuestaUsuario: String(respuestaUsuario ?? ""),
        xpGanado,
      },
    });

    const usuario = await awardXp(Number(usuarioId), xpGanado);
    res.json({ intento, xpGanado, usuario });
  } catch (error) {
    console.error("Error al registrar respuesta:", error);
    res.status(500).json({ error: "Error al registrar intento de quiz" });
  }
};

export const listarFlashcards = async (req, res) => {
  try {
    const { moduloSlug, usuarioId } = req.query;
    const where = {};
    if (moduloSlug && moduloSlug !== "todos") {
      const m = await prisma.modulo.findUnique({ where: { slug: String(moduloSlug) } });
      if (m) where.moduloId = m.id;
    }

    const cards = await prisma.flashcard.findMany({
      where,
      include: { modulo: { select: { slug: true, titulo: true, icono: true, color: true } } },
      orderBy: { id: "asc" },
    });

    let progMap = new Map();
    if (usuarioId) {
      const progs = await prisma.progresoFlashcard.findMany({
        where: { usuarioId: Number(usuarioId) },
      });
      progMap = new Map(progs.map((p) => [p.flashcardId, p]));
    }

    const result = cards.map((c) => ({
      ...c,
      nivelDominio: progMap.get(c.id)?.nivelDominio ?? "nuevo",
      vecesRepasada: progMap.get(c.id)?.vecesRepasada ?? 0,
    }));

    res.json(result);
  } catch (error) {
    console.error("Error al listar flashcards:", error);
    res.status(500).json({ error: "Error al cargar flashcards" });
  }
};

export const repasarFlashcard = async (req, res) => {
  try {
    const { usuarioId, flashcardId, nivelDominio } = req.body;
    if (!usuarioId || !flashcardId || !nivelDominio) {
      return res.status(400).json({ error: "Faltan datos de repaso" });
    }

    const prog = await prisma.progresoFlashcard.upsert({
      where: {
        usuarioId_flashcardId: {
          usuarioId: Number(usuarioId),
          flashcardId: Number(flashcardId),
        },
      },
      update: {
        nivelDominio: String(nivelDominio),
        vecesRepasada: { increment: 1 },
        ultimaRevision: new Date(),
      },
      create: {
        usuarioId: Number(usuarioId),
        flashcardId: Number(flashcardId),
        nivelDominio: String(nivelDominio),
        vecesRepasada: 1,
      },
    });

    const xpGanado = nivelDominio === "facil" ? 8 : 5;
    const usuario = await awardXp(Number(usuarioId), xpGanado);
    res.json({ progreso: prog, xpGanado, usuario });
  } catch (error) {
    console.error("Error al repasar flashcard:", error);
    res.status(500).json({ error: "Error al guardar repaso de flashcard" });
  }
};

export const listarSimulaciones = async (req, res) => {
  try {
    const usuarioId = Number(req.query.usuarioId);
    if (!usuarioId) return res.json([]);
    const sims = await prisma.simulacionGuardada.findMany({
      where: { usuarioId },
      orderBy: { creadoEn: "desc" },
    });
    res.json(
      sims.map((s) => ({
        ...s,
        datos: JSON.parse(s.datosJson),
        resultado: JSON.parse(s.resultadoJson),
      }))
    );
  } catch (error) {
    console.error("Error al listar simulaciones:", error);
    res.status(500).json({ error: "Error al obtener simulaciones guardadas" });
  }
};

export const guardarSimulacion = async (req, res) => {
  try {
    const { usuarioId, tipo, titulo, datos, resultado } = req.body;
    if (!usuarioId || !tipo || !titulo) {
      return res.status(400).json({ error: "usuarioId, tipo y titulo son obligatorios" });
    }

    const sim = await prisma.simulacionGuardada.create({
      data: {
        usuarioId: Number(usuarioId),
        tipo: String(tipo),
        titulo: String(titulo),
        datosJson: JSON.stringify(datos ?? {}),
        resultadoJson: JSON.stringify(resultado ?? {}),
      },
    });

    const usuario = await awardXp(Number(usuarioId), 10);
    res.status(201).json({ simulacion: sim, xpGanado: 10, usuario });
  } catch (error) {
    console.error("Error al guardar simulación:", error);
    res.status(500).json({ error: "Error al guardar simulación" });
  }
};

export const eliminarSimulacion = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await prisma.simulacionGuardada.delete({ where: { id } });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error al eliminar simulación:", error);
    res.status(500).json({ error: "Error al eliminar simulación" });
  }
};

export const buscarEnTutor = async (req, res) => {
  try {
    const q = String(req.query.q ?? "").trim().toLowerCase();
    if (!q) {
      return res.json({ query: "", resultados: [] });
    }

    const terms = q
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    const normalize = (str) =>
      String(str ?? "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const [lecciones, flashcards] = await Promise.all([
      prisma.leccion.findMany({
        include: { modulo: { select: { slug: true, titulo: true, icono: true } } },
      }),
      prisma.flashcard.findMany({
        include: { modulo: { select: { slug: true, titulo: true, icono: true } } },
      }),
    ]);

    const hits = [];

    for (const lec of lecciones) {
      const content = JSON.parse(lec.contenidoJson);
      const fullText = normalize(
        `${lec.modulo.titulo} ${lec.titulo} ${lec.resumen} ${JSON.stringify(content)}`
      );
      let score = 0;
      for (const term of terms) {
        if (fullText.includes(term)) score += 2;
        if (normalize(lec.titulo).includes(term)) score += 4;
      }
      if (score > 0) {
        hits.push({
          tipo: "leccion",
          score,
          moduloSlug: lec.modulo.slug,
          moduloTitulo: lec.modulo.titulo,
          icono: lec.modulo.icono,
          titulo: lec.titulo,
          resumen: lec.resumen,
          formulas: content.formulas || [],
          ejemplo: content.ejemploResuelto || null,
          simuladorTipo: lec.simuladorTipo,
          simuladorPreset: lec.simuladorPreset,
        });
      }
    }

    for (const fc of flashcards) {
      const fullText = normalize(`${fc.frente} ${fc.reverso} ${fc.formula ?? ""} ${fc.ejemplo ?? ""}`);
      let score = 0;
      for (const term of terms) {
        if (fullText.includes(term)) score += 1.5;
      }
      if (score > 0) {
        hits.push({
          tipo: "flashcard",
          score,
          moduloSlug: fc.modulo.slug,
          moduloTitulo: fc.modulo.titulo,
          icono: fc.modulo.icono,
          titulo: fc.frente,
          resumen: fc.reverso,
          formulas: fc.formula ? [{ nombre: "Fórmula", expresion: fc.formula }] : [],
          ejemplo: fc.ejemplo ? { titulo: "Ejemplo rápido", resultado: fc.ejemplo } : null,
        });
      }
    }

    hits.sort((a, b) => b.score - a.score);
    res.json({ query: q, resultados: hits.slice(0, 6) });
  } catch (error) {
    console.error("Error en tutor:", error);
    res.status(500).json({ error: "Error en búsqueda del tutor" });
  }
};
