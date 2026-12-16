import { OFFLINE_MODULOS, OFFLINE_EVALUACIONES } from "./offlineData.js";

const STORAGE_KEY = "io_studio_offline_db_v2";

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  const initDb = {
    usuarios: [
      {
        id: 1,
        email: "estudiante@io.edu",
        name: "Estudiante IO",
        rol: "estudiante",
        documentoId: "CI-1000001",
        universidad: "Facultad de Ingeniería",
        carrera: "Ingeniería de Sistemas",
        semestre: "6to Semestre",
        passwordPlain: "123456",
        verificado: true,
        metodoVerificacion: "correo_institucional",
        fechaVerificacion: new Date().toISOString(),
        xp: 120,
        nivel: 2,
        rachaDias: 1,
      },
      {
        id: 2,
        email: "docente@io.edu",
        name: "Docente Titular IO",
        rol: "docente",
        universidad: "Facultad de Ingeniería",
        carrera: "Investigación Operativa",
        semestre: "Docente",
        passwordPlain: "docente2026",
        verificado: true,
        metodoVerificacion: "cuenta_docente",
        fechaVerificacion: new Date().toISOString(),
        xp: 0,
        nivel: 1,
        rachaDias: 1,
      },
    ],
    progresosLeccion: [],
    intentosQuiz: [],
    progresosFlashcard: [],
    simulaciones: [],
  };
  saveDb(initDb);
  return initDb;
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore
  }
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function generarDinamicasBrowser(cantidad = 3, moduloSlug = null) {
  const gens = {
    "pert-y-cpm": () => {
      const o = randInt(2, 8), m = o + randInt(2, 8), p = m + randInt(2, 12);
      const e = Number(((o + 4 * m + p) / 6).toFixed(2));
      const w1 = Number(((o + m + p) / 3).toFixed(2));
      const w2 = Number(((o + 2 * m + p) / 4).toFixed(2));
      const w3 = Number((e + randInt(2, 5)).toFixed(2));
      return {
        id: `dyn-pert-${Date.now()}-${randInt(10, 99)}`,
        esDinamica: true,
        moduloSlug: "pert-y-cpm",
        tipo: "calculo",
        dificultad: "intermedio",
        enunciado: `[Ejercicio Dinámico] Actividad con O=${o}, M=${m} y P=${p} días. ¿Cuál es el tiempo esperado PERT (E)?`,
        opciones: shuffle([`${e} días`, `${w1} días`, `${w2} días`, `${w3} días`]),
        respuestaCorrecta: `${e} días`,
        explicacion: `E = (O + 4M + P)/6 = (${o} + 4×${m} + ${p})/6 = ${e} días.`,
        formulaRelacionada: "E = (O + 4M + P) ÷ 6",
      };
    },
    "modelos-de-inventario": () => {
      const qT = randInt(4, 15) * 10, g = randInt(2, 10) * 2, k = randInt(2, 8) * 10;
      const d = Math.round((qT * qT * g) / (2 * k));
      const q = Number(Math.sqrt((2 * k * d) / g).toFixed(1));
      return {
        id: `dyn-eoq-${Date.now()}-${randInt(10, 99)}`,
        esDinamica: true,
        moduloSlug: "modelos-de-inventario",
        tipo: "calculo",
        dificultad: "basico",
        enunciado: `[Ejercicio Dinámico] Demanda D=${d} u/año, costo pedir K=$${k}, almacenar G=$${g}/u. ¿Cuál es el EOQ (Q*)?`,
        opciones: shuffle([
          `${q} unidades`,
          `${Number((q * 1.4).toFixed(1))} unidades`,
          `${Number((q * 0.65).toFixed(1))} unidades`,
          `${Number((q + 18).toFixed(1))} unidades`,
        ]),
        respuestaCorrecta: `${q} unidades`,
        explicacion: `Q* = √(2×${k}×${d}/${g}) = ${q} unidades.`,
        formulaRelacionada: "Q* = √(2·K·D / G)",
      };
    },
    "transporte-transbordo-asignacion": () => {
      const m = randInt(3, 6), n = randInt(3, 7), vb = m + n - 1;
      return {
        id: `dyn-tr-${Date.now()}-${randInt(10, 99)}`,
        esDinamica: true,
        moduloSlug: "transporte-transbordo-asignacion",
        tipo: "calculo",
        dificultad: "basico",
        enunciado: `[Ejercicio Dinámico] Transporte equilibrado con ${m} fuentes y ${n} destinos. ¿Cuántas variables básicas tiene?`,
        opciones: shuffle([`${vb}`, `${m + n}`, `${m * n}`, `${vb - 1}`]),
        respuestaCorrecta: `${vb}`,
        explicacion: `Variables básicas = m + n − 1 = ${m} + ${n} − 1 = ${vb}.`,
        formulaRelacionada: "# V.B. = m + n − 1",
      };
    },
  };
  const pool = moduloSlug && gens[moduloSlug] ? [gens[moduloSlug]] : Object.values(gens);
  return Array.from({ length: cantidad }, (_, i) => pool[i % pool.length]());
}

function normalize(str) {
  return String(str ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildModuloRecords() {
  let lecIdCounter = 1;
  return OFFLINE_MODULOS.map((m, mIdx) => {
    const moduloId = mIdx + 1;
    const ev = OFFLINE_EVALUACIONES[m.slug] || { preguntas: [], flashcards: [] };
    const lecciones = m.lecciones.map((l) => ({
      id: lecIdCounter++,
      moduloId,
      orden: l.orden,
      titulo: l.titulo,
      resumen: l.resumen,
      simuladorTipo: l.simuladorTipo,
      simuladorPreset: l.simuladorPreset,
      contenido: l.contenido,
    }));
    const preguntas = ev.preguntas.map((p, idx) => ({
      id: moduloId * 100 + idx + 1,
      moduloId,
      moduloSlug: m.slug,
      moduloTitulo: m.titulo,
      moduloIcono: m.icono,
      ...p,
    }));
    const flashcards = ev.flashcards.map((f, idx) => ({
      id: moduloId * 100 + idx + 1,
      moduloId,
      modulo: { slug: m.slug, titulo: m.titulo, icono: m.icono, color: m.color },
      ...f,
    }));
    return {
      id: moduloId,
      slug: m.slug,
      orden: m.orden,
      titulo: m.titulo,
      subtitulo: m.subtitulo,
      descripcion: m.descripcion,
      icono: m.icono,
      color: m.color,
      paginasPdf: m.paginasPdf,
      estimadoMinutos: m.estimadoMinutos,
      lecciones,
      preguntas,
      flashcards,
    };
  });
}

const MODS = buildModuloRecords();

export async function offlineRequest(url, options = {}) {
  const db = loadDb();
  const parsed = new URL(url, "http://offline.local");
  const path = parsed.pathname;
  const method = (options.method || "GET").toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  if (path === "/api/health") {
    return { status: "ok", database: "offline-local" };
  }

  if (path === "/api/usuarios" && method === "GET") {
    return db.usuarios;
  }

  if ((path === "/api/estudiantes/registrar" || path === "/api/usuarios") && method === "POST") {
    const rol = body.rol === "docente" ? "docente" : "estudiante";
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "").trim();
    const doc = body.documentoId ? String(body.documentoId).trim().toUpperCase() : null;
    if (!email || !name || !body.universidad || !body.password) {
      throw new Error("Nombre, correo, institución y contraseña son obligatorios.");
    }
    if (rol === "estudiante" && (!doc || !body.carrera || !body.semestre)) {
      throw new Error("Completa documento de identidad, carrera y semestre.");
    }
    if (db.usuarios.some((u) => u.email === email || (doc && u.documentoId === doc))) {
      throw new Error("El correo o documento ya está registrado.");
    }
    const u = {
      id: Date.now(),
      email,
      name,
      rol,
      documentoId: doc,
      universidad: body.universidad.trim(),
      carrera: (body.carrera || "Investigación Operativa").trim(),
      semestre: (body.semestre || (rol === "docente" ? "Docente" : "")).trim(),
      passwordPlain: body.password.trim(),
      verificado: true,
      metodoVerificacion: email.includes(".edu") ? "correo_institucional" : "registro_academico",
      fechaVerificacion: new Date().toISOString(),
      xp: 0,
      nivel: 1,
      rachaDias: 1,
    };
    db.usuarios.push(u);
    saveDb(db);
    return { mensaje: "Cuenta verificada y registrada", usuario: u };
  }

  if (path === "/api/estudiantes/login" && method === "POST") {
    const emailInput = String(body.email || body.identificador || "").trim().toLowerCase();
    const pass = String(body.password || "").trim();
    const u = db.usuarios.find((x) => x.email === emailInput && x.passwordPlain === pass);
    if (!u) throw new Error("Correo o contraseña incorrectos.");
    if (body.rolEsperado && u.rol !== body.rolEsperado) {
      throw new Error(`Esta cuenta pertenece al perfil ${u.rol.toUpperCase()}.`);
    }
    return { mensaje: "Sesión iniciada", usuario: u };
  }

  const delEstudiante = path.match(/^\/api\/docente\/estudiantes\/(\d+)$/);
  if (delEstudiante && method === "DELETE") {
    const docenteId = Number(parsed.searchParams.get("docenteId"));
    const docente = db.usuarios.find((u) => u.id === docenteId);
    if (!docente || docente.rol !== "docente") throw new Error("Acceso exclusivo para Docente.");
    const estudianteId = Number(delEstudiante[1]);
    const estudiante = db.usuarios.find((u) => u.id === estudianteId);
    if (!estudiante || estudiante.rol !== "estudiante") throw new Error("Estudiante no encontrado.");
    db.usuarios = db.usuarios.filter((u) => u.id !== estudianteId);
    for (const key of ["progresosLeccion", "intentosQuiz", "progresosFlashcard", "simulaciones"]) {
      db[key] = db[key].filter((item) => item.usuarioId !== estudianteId);
    }
    saveDb(db);
    return { ok: true, mensaje: "Estudiante eliminado correctamente." };
  }

  if (path === "/api/docente/estudiantes") {
    const docenteId = Number(parsed.searchParams.get("docenteId"));
    const docUser = db.usuarios.find((u) => u.id === docenteId);
    if (!docUser || docUser.rol !== "docente") throw new Error("Acceso exclusivo para Docente.");
    const totalLecciones = MODS.reduce((s, m) => s + m.lecciones.length, 0);
    const estudiantes = db.usuarios
      .filter((u) => u.rol === "estudiante")
      .map((est) => {
        const comp = db.progresosLeccion.filter((p) => p.usuarioId === est.id && p.completado).length;
        const ints = db.intentosQuiz.filter((i) => i.usuarioId === est.id);
        const ok = ints.filter((i) => i.esCorrecta).length;
        const fl = db.progresosFlashcard.filter((f) => f.usuarioId === est.id && f.nivelDominio === "facil").length;
        const sims = db.simulaciones.filter((s) => s.usuarioId === est.id);
        return {
          ...est,
          leccionesCompletadas: comp,
          totalLecciones,
          porcentajeProgreso: totalLecciones ? Math.round((comp / totalLecciones) * 100) : 0,
          intentosQuiz: ints.length,
          respuestasCorrectas: ok,
          precisionQuiz: ints.length ? Math.round((ok / ints.length) * 100) : 0,
          flashcardsDominadas: fl,
          simulacionesGuardadas: sims.length,
          simulaciones: sims,
          apuntes: [],
        };
      });
    const prom = estudiantes.length
      ? Math.round(estudiantes.reduce((s, e) => s + e.porcentajeProgreso, 0) / estudiantes.length)
      : 0;
    return {
      resumenGlobal: {
        totalEstudiantes: estudiantes.length,
        promedioProgreso: prom,
        totalIntentosQuiz: estudiantes.reduce((s, e) => s + e.intentosQuiz, 0),
        precisionPromedio: 0,
      },
      estudiantes,
    };
  }

  const resMatch = path.match(/^\/api\/usuarios\/(\d+)\/resumen$/);
  if (resMatch) {
    const uid = Number(resMatch[1]);
    const usuario = db.usuarios.find((u) => u.id === uid) || db.usuarios[0];
    const totalLecciones = MODS.reduce((s, m) => s + m.lecciones.length, 0);
    const leccionesCompletadas = db.progresosLeccion.filter((p) => p.usuarioId === usuario.id && p.completado).length;
    const intentos = db.intentosQuiz.filter((i) => i.usuarioId === usuario.id);
    const correctas = intentos.filter((i) => i.esCorrecta).length;
    const flashcardsDominadas = db.progresosFlashcard.filter((f) => f.usuarioId === usuario.id && f.nivelDominio === "facil").length;
    const simulacionesGuardadas = db.simulaciones.filter((s) => s.usuarioId === usuario.id).length;

    return {
      usuario,
      estadisticas: {
        totalLecciones,
        leccionesCompletadas,
        porcentajeProgreso: totalLecciones ? Math.round((leccionesCompletadas / totalLecciones) * 100) : 0,
        intentosQuiz: intentos.length,
        respuestasCorrectas: correctas,
        precisionQuiz: intentos.length ? Math.round((correctas / intentos.length) * 100) : 0,
        flashcardsDominadas,
        simulacionesGuardadas,
      },
    };
  }

  if (path === "/api/modulos") {
    const uid = Number(parsed.searchParams.get("usuarioId") || 1);
    return MODS.map((m) => {
      const completadas = m.lecciones.filter((l) =>
        db.progresosLeccion.some((p) => p.usuarioId === uid && p.leccionId === l.id && p.completado)
      ).length;
      return {
        ...m,
        _count: {
          lecciones: m.lecciones.length,
          preguntas: m.preguntas.length,
          flashcards: m.flashcards.length,
        },
        progreso: {
          completadas,
          total: m.lecciones.length,
          porcentaje: Math.round((completadas / m.lecciones.length) * 100),
        },
      };
    });
  }

  const modMatch = path.match(/^\/api\/modulos\/([^/]+)$/);
  if (modMatch) {
    const slug = modMatch[1];
    const uid = Number(parsed.searchParams.get("usuarioId") || 1);
    const mod = MODS.find((m) => m.slug === slug);
    if (!mod) throw new Error("Módulo no encontrado");
    return {
      ...mod,
      lecciones: mod.lecciones.map((l) => {
        const prog = db.progresosLeccion.find((p) => p.usuarioId === uid && p.leccionId === l.id);
        return { ...l, completado: prog?.completado ?? false, notas: prog?.notas ?? "" };
      }),
    };
  }

  if (path === "/api/progreso/leccion" && method === "POST") {
    const { usuarioId, leccionId, completado, notas } = body;
    let prog = db.progresosLeccion.find((p) => p.usuarioId === usuarioId && p.leccionId === leccionId);
    const prevDone = prog?.completado ?? false;
    if (!prog) {
      prog = { usuarioId, leccionId, completado: Boolean(completado), notas: notas || "" };
      db.progresosLeccion.push(prog);
    } else {
      if (typeof completado === "boolean") prog.completado = completado;
      if (typeof notas === "string") prog.notas = notas;
    }
    let xpGanado = 0;
    const u = db.usuarios.find((x) => x.id === usuarioId);
    if (completado === true && !prevDone && u) {
      xpGanado = 25;
      u.xp += xpGanado;
      u.nivel = Math.max(1, Math.floor(u.xp / 100) + 1);
    }
    saveDb(db);
    return { progreso: prog, xpGanado, usuario: u };
  }

  if (path === "/api/quiz") {
    const slug = parsed.searchParams.get("moduloSlug") || "todos";
    const dif = parsed.searchParams.get("dificultad") || "todas";
    const lim = Number(parsed.searchParams.get("limite") || 10);
    let pool = MODS.flatMap((m) => m.preguntas);
    if (slug !== "todos") pool = pool.filter((p) => p.moduloSlug === slug);
    if (dif !== "todas") pool = pool.filter((p) => p.dificultad === dif);
    const dyn = generarDinamicasBrowser(slug !== "todos" ? 2 : 3, slug !== "todos" ? slug : null);
    return shuffle([...pool, ...dyn]).slice(0, lim);
  }

  if (path === "/api/quiz/responder" && method === "POST") {
    const { usuarioId, esCorrecta, moduloId, respuestaUsuario } = body;
    const xpGanado = esCorrecta ? 15 : 3;
    db.intentosQuiz.push({ usuarioId, moduloId: moduloId || 0, esCorrecta, respuestaUsuario, xpGanado });
    const u = db.usuarios.find((x) => x.id === usuarioId);
    if (u) {
      u.xp += xpGanado;
      u.nivel = Math.max(1, Math.floor(u.xp / 100) + 1);
    }
    saveDb(db);
    return { xpGanado, usuario: u };
  }

  if (path === "/api/flashcards") {
    const slug = parsed.searchParams.get("moduloSlug") || "todos";
    const uid = Number(parsed.searchParams.get("usuarioId") || 1);
    let cards = MODS.flatMap((m) => m.flashcards);
    if (slug !== "todos") cards = cards.filter((c) => c.modulo.slug === slug);
    return cards.map((c) => {
      const p = db.progresosFlashcard.find((x) => x.usuarioId === uid && x.flashcardId === c.id);
      return { ...c, nivelDominio: p?.nivelDominio ?? "nuevo", vecesRepasada: p?.vecesRepasada ?? 0 };
    });
  }

  if (path === "/api/flashcards/repasar" && method === "POST") {
    const { usuarioId, flashcardId, nivelDominio } = body;
    let p = db.progresosFlashcard.find((x) => x.usuarioId === usuarioId && x.flashcardId === flashcardId);
    if (!p) {
      p = { usuarioId, flashcardId, nivelDominio, vecesRepasada: 1 };
      db.progresosFlashcard.push(p);
    } else {
      p.nivelDominio = nivelDominio;
      p.vecesRepasada += 1;
    }
    const xpGanado = nivelDominio === "facil" ? 8 : 5;
    const u = db.usuarios.find((x) => x.id === usuarioId);
    if (u) {
      u.xp += xpGanado;
      u.nivel = Math.max(1, Math.floor(u.xp / 100) + 1);
    }
    saveDb(db);
    return { progreso: p, xpGanado, usuario: u };
  }

  if (path === "/api/simulaciones" && method === "GET") {
    const uid = Number(parsed.searchParams.get("usuarioId") || 1);
    return db.simulaciones.filter((s) => s.usuarioId === uid);
  }

  if (path === "/api/simulaciones" && method === "POST") {
    const { usuarioId, tipo, titulo, datos, resultado } = body;
    const sim = {
      id: Date.now(),
      usuarioId,
      tipo,
      titulo,
      datos,
      resultado,
      creadoEn: new Date().toISOString(),
    };
    db.simulaciones.unshift(sim);
    const u = db.usuarios.find((x) => x.id === usuarioId);
    if (u) {
      u.xp += 10;
      u.nivel = Math.max(1, Math.floor(u.xp / 100) + 1);
    }
    saveDb(db);
    return { simulacion: sim, xpGanado: 10, usuario: u };
  }

  const delSim = path.match(/^\/api\/simulaciones\/(\d+)$/);
  if (delSim && method === "DELETE") {
    const sid = Number(delSim[1]);
    db.simulaciones = db.simulaciones.filter((s) => s.id !== sid);
    saveDb(db);
    return { ok: true };
  }

  if (path === "/api/tutor/buscar") {
    const q = parsed.searchParams.get("q") || "";
    const terms = normalize(q).split(/\s+/).filter((t) => t.length > 2);
    const hits = [];
    for (const m of MODS) {
      for (const l of m.lecciones) {
        const text = normalize(`${m.titulo} ${l.titulo} ${l.resumen} ${JSON.stringify(l.contenido)}`);
        let score = 0;
        for (const t of terms) {
          if (text.includes(t)) score += 2;
          if (normalize(l.titulo).includes(t)) score += 4;
        }
        if (score > 0) {
          hits.push({
            tipo: "leccion",
            score,
            moduloSlug: m.slug,
            moduloTitulo: m.titulo,
            icono: m.icono,
            titulo: l.titulo,
            resumen: l.resumen,
            formulas: l.contenido.formulas || [],
            ejemplo: l.contenido.ejemploResuelto || null,
            simuladorTipo: l.simuladorTipo,
            simuladorPreset: l.simuladorPreset,
          });
        }
      }
    }
    hits.sort((a, b) => b.score - a.score);
    return { query: q, resultados: hits.slice(0, 6) };
  }

  throw new Error("Ruta no soportada en modo local");
}
