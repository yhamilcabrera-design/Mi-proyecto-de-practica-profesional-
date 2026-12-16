import prisma from "../lib/prisma.js";
import { hashPassword, verifyPassword, esCorreoInstitucional } from "../lib/auth.js";

function calcularNivel(xp) {
  return Math.max(1, Math.floor(xp / 100) + 1);
}

export function sanitizeUsuario(u) {
  if (!u) return null;
  const { passwordHash: _omit, ...safe } = u;
  return safe;
}

export async function awardXp(usuarioId, xpGain) {
  const user = await prisma.usuario.findUnique({ where: { id: usuarioId } });
  if (!user) return null;
  const nuevoXp = user.xp + xpGain;
  const nuevoNivel = calcularNivel(nuevoXp);
  const updated = await prisma.usuario.update({
    where: { id: usuarioId },
    data: { xp: nuevoXp, nivel: nuevoNivel },
  });
  return sanitizeUsuario(updated);
}

export const listarUsuarios = async (_req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      where: { verificado: true },
      orderBy: { id: "asc" },
    });
    res.json(usuarios.map(sanitizeUsuario));
  } catch (error) {
    console.error("Error al listar usuarios:", error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

export const registrarEstudiante = async (req, res) => {
  try {
    const {
      rol = "estudiante",
      name,
      email,
      documentoId,
      universidad,
      carrera,
      semestre,
      password,
    } = req.body;

    const rolNorm = rol === "docente" ? "docente" : "estudiante";

    if (!name?.trim() || !email?.trim() || !universidad?.trim() || !password?.trim()) {
      return res.status(400).json({
        error: "Nombre completo, correo, institución y contraseña son obligatorios.",
      });
    }

    if (rolNorm === "estudiante" && (!documentoId?.trim() || !carrera?.trim() || !semestre?.trim())) {
      return res.status(400).json({
        error: "Completa tu documento de identidad, carrera y semestre.",
      });
    }

    const emailNorm = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNorm)) {
      return res.status(400).json({ error: "Ingresa un correo electrónico válido." });
    }

    const docNorm = documentoId?.trim() ? documentoId.trim().toUpperCase() : null;
    if (docNorm && docNorm.length < 5) {
      return res.status(400).json({ error: "El documento de identidad debe tener al menos 5 caracteres." });
    }

    if (password.trim().length < 4) {
      return res.status(400).json({ error: "La contraseña debe tener al menos 4 caracteres." });
    }

    const whereDup = docNorm ? [{ email: emailNorm }, { documentoId: docNorm }] : [{ email: emailNorm }];
    const existente = await prisma.usuario.findFirst({ where: { OR: whereDup } });
    if (existente) {
      if (existente.email === emailNorm) {
        return res.status(400).json({ error: "Este correo ya está registrado. Inicia sesión con tu cuenta." });
      }
      return res.status(400).json({ error: "Este documento de identidad ya está registrado." });
    }

    const institucional = esCorreoInstitucional(emailNorm);
    const metodoVerificacion =
      rolNorm === "docente"
        ? institucional
          ? "docente_institucional"
          : "registro_docente"
        : institucional
        ? "correo_institucional"
        : "registro_academico";

    const nuevoUsuario = await prisma.usuario.create({
      data: {
        email: emailNorm,
        name: name.trim(),
        rol: rolNorm,
        documentoId: docNorm,
        universidad: universidad.trim(),
        carrera: carrera?.trim() || "Investigación Operativa",
        semestre: semestre?.trim() || (rolNorm === "docente" ? "Docente" : ""),
        passwordHash: hashPassword(password.trim()),
        verificado: true,
        metodoVerificacion,
        fechaVerificacion: new Date(),
      },
    });

    res.status(201).json({
      mensaje:
        rolNorm === "docente"
          ? "Cuenta de Docente registrada y verificada"
          : "Estudiante verificado y registrado en la base de datos",
      usuario: sanitizeUsuario(nuevoUsuario),
    });
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    res.status(500).json({ error: "Error interno al registrar y verificar cuenta" });
  }
};

export const loginEstudiante = async (req, res) => {
  try {
    const emailInput = req.body.email || req.body.identificador;
    const { password, rolEsperado } = req.body;

    if (!emailInput?.trim() || !password?.trim()) {
      return res.status(400).json({ error: "Ingresa tu correo electrónico y contraseña." });
    }

    const emailNorm = emailInput.trim().toLowerCase();
    const user = await prisma.usuario.findUnique({
      where: { email: emailNorm },
    });

    if (!user || !verifyPassword(password.trim(), user.passwordHash)) {
      return res.status(401).json({ error: "Correo o contraseña incorrectos." });
    }

    if (!user.verificado) {
      return res.status(403).json({ error: "Tu cuenta aún no está verificada." });
    }

    if (rolEsperado && user.rol !== rolEsperado) {
      return res.status(403).json({
        error: `Esta cuenta pertenece al perfil de ${user.rol.toUpperCase()}. Selecciona la opción "${
          user.rol === "docente" ? "Docente" : "Estudiante"
        }" para ingresar.`,
      });
    }

    res.json({
      mensaje: "Sesión iniciada correctamente",
      usuario: sanitizeUsuario(user),
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
};

export const eliminarEstudiante = async (req, res) => {
  try {
    const docenteId = Number(req.query.docenteId);
    const estudianteId = Number(req.params.id);
    if (!docenteId) {
      return res.status(401).json({ error: "Se requiere una sesi?n de docente v?lida." });
    }

    const docente = await prisma.usuario.findUnique({ where: { id: docenteId } });
    if (!docente || docente.rol !== "docente") {
      return res.status(403).json({ error: "Acceso exclusivo para cuentas de Docente." });
    }

    const estudiante = await prisma.usuario.findUnique({ where: { id: estudianteId } });
    if (!estudiante || estudiante.rol !== "estudiante") {
      return res.status(404).json({ error: "Estudiante no encontrado." });
    }

    await prisma.usuario.delete({ where: { id: estudianteId } });
    res.json({ ok: true, mensaje: "Estudiante eliminado correctamente." });
  } catch (error) {
    console.error("Error al eliminar estudiante:", error);
    res.status(500).json({ error: "Error al eliminar al estudiante." });
  }
};

export const obtenerAvanceDocente = async (req, res) => {
  try {
    const docenteId = Number(req.query.docenteId);
    if (!docenteId) {
      return res.status(401).json({ error: "Se requiere una sesión de docente válida." });
    }
    const docente = await prisma.usuario.findUnique({ where: { id: docenteId } });
    if (!docente || docente.rol !== "docente") {
      return res.status(403).json({ error: "Acceso exclusivo para cuentas de Docente." });
    }

    const [totalLecciones, leccionesCatalogo, estudiantes] = await Promise.all([
      prisma.leccion.count(),
      prisma.leccion.findMany({
        include: { modulo: { select: { orden: true, titulo: true, icono: true } } },
        orderBy: [{ moduloId: "asc" }, { orden: "asc" }],
      }),
      prisma.usuario.findMany({
        where: { rol: "estudiante" },
        orderBy: { creadoEn: "desc" },
        include: {
          progresosLeccion: true,
          intentosQuiz: true,
          progresosFlashcard: true,
          simulaciones: {
            select: { id: true, tipo: true, titulo: true, creadoEn: true },
            orderBy: { creadoEn: "desc" },
          },
        },
      }),
    ]);

    const leccionMap = new Map(leccionesCatalogo.map((l) => [l.id, l]));

    const lista = estudiantes.map((est) => {
      const completadas = est.progresosLeccion.filter((p) => p.completado);
      const quizTotal = est.intentosQuiz.length;
      const quizOk = est.intentosQuiz.filter((i) => i.esCorrecta).length;
      const flashDom = est.progresosFlashcard.filter((f) => f.nivelDominio === "facil").length;

      return {
        id: est.id,
        name: est.name || "Sin nombre",
        email: est.email,
        documentoId: est.documentoId || "N/D",
        universidad: est.universidad || "N/D",
        carrera: est.carrera || "N/D",
        semestre: est.semestre || "N/D",
        verificado: est.verificado,
        metodoVerificacion: est.metodoVerificacion || "registro_academico",
        xp: est.xp,
        nivel: est.nivel,
        creadoEn: est.creadoEn,
        leccionesCompletadas: completadas.length,
        totalLecciones,
        porcentajeProgreso: totalLecciones ? Math.round((completadas.length / totalLecciones) * 100) : 0,
        intentosQuiz: quizTotal,
        respuestasCorrectas: quizOk,
        precisionQuiz: quizTotal ? Math.round((quizOk / quizTotal) * 100) : 0,
        flashcardsDominadas: flashDom,
        simulacionesGuardadas: est.simulaciones.length,
        simulaciones: est.simulaciones,
        apuntes: est.progresosLeccion
          .filter((p) => p.notas && p.notas.trim().length > 0)
          .map((p) => ({
            leccion: leccionMap.get(p.leccionId)?.titulo || `Lección ${p.leccionId}`,
            modulo: leccionMap.get(p.leccionId)?.modulo?.titulo || "",
            notas: p.notas,
            completado: p.completado,
          })),
      };
    });

    const totalEst = lista.length;
    const promedioProgreso = totalEst
      ? Math.round(lista.reduce((s, e) => s + e.porcentajeProgreso, 0) / totalEst)
      : 0;
    const totalIntentosQuiz = lista.reduce((s, e) => s + e.intentosQuiz, 0);
    const totalCorrectasQuiz = lista.reduce((s, e) => s + e.respuestasCorrectas, 0);

    res.json({
      resumenGlobal: {
        totalEstudiantes: totalEst,
        promedioProgreso,
        totalIntentosQuiz,
        precisionPromedio: totalIntentosQuiz ? Math.round((totalCorrectasQuiz / totalIntentosQuiz) * 100) : 0,
      },
      estudiantes: lista,
    });
  } catch (error) {
    console.error("Error al obtener avance docente:", error);
    res.status(500).json({ error: "Error al cargar el avance de los estudiantes" });
  }
};

export const eliminarEstudianteDocente = async (req, res) => {
  try {
    const docenteId = Number(req.query.docenteId || req.body?.docenteId);
    if (!docenteId) {
      return res.status(401).json({ error: "Debes iniciar sesión como docente" });
    }

    const docente = await prisma.usuario.findUnique({ where: { id: docenteId } });
    if (!docente || docente.rol !== "docente") {
      return res.status(403).json({ error: "Acceso restringido exclusivamente para docentes" });
    }

    const estudianteId = Number(req.params.id);
    if (!Number.isInteger(estudianteId) || estudianteId <= 0) {
      return res.status(400).json({ error: "ID de estudiante inválido" });
    }

    const objetivo = await prisma.usuario.findUnique({ where: { id: estudianteId } });
    if (!objetivo) {
      return res.status(404).json({ error: "Estudiante no encontrado" });
    }
    if (objetivo.rol !== "estudiante") {
      return res.status(403).json({ error: "Solo se pueden eliminar cuentas de estudiantes" });
    }

    await prisma.usuario.delete({ where: { id: estudianteId } });
    res.json({
      ok: true,
      id: estudianteId,
      mensaje: `Estudiante ${objetivo.name || objetivo.email} eliminado de la base de datos`,
    });
  } catch (error) {
    console.error("Error al eliminar estudiante:", error);
    res.status(500).json({ error: "No se pudo eliminar al estudiante" });
  }
};

export const obtenerResumenUsuario = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const usuario = await prisma.usuario.findUnique({ where: { id } });
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const [totalLecciones, leccionesCompletadas, intentos, flashcardsDominadas, simulaciones] =
      await Promise.all([
        prisma.leccion.count(),
        prisma.progresoLeccion.count({ where: { usuarioId: id, completado: true } }),
        prisma.intentoQuiz.findMany({ where: { usuarioId: id } }),
        prisma.progresoFlashcard.count({ where: { usuarioId: id, nivelDominio: "facil" } }),
        prisma.simulacionGuardada.count({ where: { usuarioId: id } }),
      ]);

    const correctas = intentos.filter((i) => i.esCorrecta).length;
    res.json({
      usuario: sanitizeUsuario(usuario),
      estadisticas: {
        totalLecciones,
        leccionesCompletadas,
        porcentajeProgreso: totalLecciones ? Math.round((leccionesCompletadas / totalLecciones) * 100) : 0,
        intentosQuiz: intentos.length,
        respuestasCorrectas: correctas,
        precisionQuiz: intentos.length ? Math.round((correctas / intentos.length) * 100) : 0,
        flashcardsDominadas,
        simulacionesGuardadas: simulaciones,
      },
    });
  } catch (error) {
    console.error("Error al obtener resumen:", error);
    res.status(500).json({ error: "Error al obtener resumen del usuario" });
  }
};

export const crearUsuario = registrarEstudiante;
