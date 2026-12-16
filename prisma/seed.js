import "dotenv/config";
import prisma from "../src/lib/prisma.js";
import { hashPassword } from "../src/lib/auth.js";
import { modulosParte1 } from "./data/modulosParte1.js";
import { modulosParte2 } from "./data/modulosParte2.js";
import { evaluacionesPorModulo } from "./data/evaluaciones.js";

const todosModulos = [...modulosParte1, ...modulosParte2];

async function seed() {
  console.log("🌱 Poblando base de datos Turso con el contenido completo del PDF...");

  const codigosCurso = [
    { codigo: "IO-2026", nombreCurso: "Investigación Operativa I" },
    { codigo: "ING-2026", nombreCurso: "Ingeniería de Sistemas / Industrial" },
    { codigo: "OPS-2026", nombreCurso: "Optimización y Modelos Matemáticos" },
  ];
  for (const cc of codigosCurso) {
    await prisma.codigoCurso.upsert({
      where: { codigo: cc.codigo },
      update: { nombreCurso: cc.nombreCurso, activo: true },
      create: { codigo: cc.codigo, nombreCurso: cc.nombreCurso, activo: true },
    });
  }
  console.log("🔑 Códigos de verificación de curso listos:", codigosCurso.map((c) => c.codigo).join(", "));

  // Actualizar o crear estudiante demo y docente demo en Turso
  const demoPass = hashPassword("123456");
  const usuarioDemo = await prisma.usuario.upsert({
    where: { email: "estudiante@io.edu" },
    update: {
      rol: "estudiante",
      documentoId: "CI-1000001",
      universidad: "Facultad de Ingeniería",
      carrera: "Ingeniería de Sistemas",
      semestre: "6to Semestre",
      verificado: true,
      metodoVerificacion: "correo_institucional",
      fechaVerificacion: new Date(),
      passwordHash: demoPass,
    },
    create: {
      email: "estudiante@io.edu",
      name: "Estudiante IO",
      rol: "estudiante",
      documentoId: "CI-1000001",
      universidad: "Facultad de Ingeniería",
      carrera: "Ingeniería de Sistemas",
      semestre: "6to Semestre",
      passwordHash: demoPass,
      verificado: true,
      metodoVerificacion: "correo_institucional",
      fechaVerificacion: new Date(),
      xp: 120,
      nivel: 2,
      rachaDias: 1,
    },
  });

  const docentePass = hashPassword("docente2026");
  await prisma.usuario.upsert({
    where: { email: "docente@io.edu" },
    update: {
      name: "Docente Titular IO",
      rol: "docente",
      universidad: "Facultad de Ingeniería",
      carrera: "Investigación Operativa",
      verificado: true,
      metodoVerificacion: "cuenta_docente",
      fechaVerificacion: new Date(),
      passwordHash: docentePass,
    },
    create: {
      email: "docente@io.edu",
      name: "Docente Titular IO",
      rol: "docente",
      universidad: "Facultad de Ingeniería",
      carrera: "Investigación Operativa",
      passwordHash: docentePass,
      verificado: true,
      metodoVerificacion: "cuenta_docente",
      fechaVerificacion: new Date(),
    },
  });
  console.log(` Usuario base listo: ${usuarioDemo.name} (${usuarioDemo.email}) + docente@io.edu`);

  for (const modData of todosModulos) {
    const existing = await prisma.modulo.findUnique({ where: { slug: modData.slug } });

    let modulo;
    if (existing) {
      modulo = await prisma.modulo.update({
        where: { id: existing.id },
        data: {
          orden: modData.orden,
          titulo: modData.titulo,
          subtitulo: modData.subtitulo,
          descripcion: modData.descripcion,
          icono: modData.icono,
          color: modData.color,
          paginasPdf: modData.paginasPdf,
          estimadoMinutos: modData.estimadoMinutos,
        },
      });
      // Reemplazar lecciones, preguntas y flashcards del módulo para mantener seed idempotente
      await prisma.leccion.deleteMany({ where: { moduloId: modulo.id } });
      await prisma.pregunta.deleteMany({ where: { moduloId: modulo.id } });
      await prisma.flashcard.deleteMany({ where: { moduloId: modulo.id } });
    } else {
      modulo = await prisma.modulo.create({
        data: {
          slug: modData.slug,
          orden: modData.orden,
          titulo: modData.titulo,
          subtitulo: modData.subtitulo,
          descripcion: modData.descripcion,
          icono: modData.icono,
          color: modData.color,
          paginasPdf: modData.paginasPdf,
          estimadoMinutos: modData.estimadoMinutos,
        },
      });
    }

    for (const lec of modData.lecciones) {
      await prisma.leccion.create({
        data: {
          moduloId: modulo.id,
          orden: lec.orden,
          titulo: lec.titulo,
          resumen: lec.resumen,
          contenidoJson: JSON.stringify(lec.contenido),
          simuladorTipo: lec.simuladorTipo,
          simuladorPreset: lec.simuladorPreset,
        },
      });
    }

    const evalData = evaluacionesPorModulo[modData.slug];
    if (evalData) {
      for (const p of evalData.preguntas) {
        await prisma.pregunta.create({
          data: {
            moduloId: modulo.id,
            tipo: p.tipo,
            dificultad: p.dificultad,
            enunciado: p.enunciado,
            opcionesJson: JSON.stringify(p.opciones),
            respuestaCorrecta: p.respuestaCorrecta,
            explicacion: p.explicacion,
            formulaRelacionada: p.formulaRelacionada,
          },
        });
      }
      for (const f of evalData.flashcards) {
        await prisma.flashcard.create({
          data: {
            moduloId: modulo.id,
            frente: f.frente,
            reverso: f.reverso,
            formula: f.formula,
            ejemplo: f.ejemplo,
          },
        });
      }
    }

    console.log(`  ✅ Módulo ${modulo.orden}: ${modulo.titulo} (${modData.lecciones.length} lecciones)`);
  }

  const counts = {
    modulos: await prisma.modulo.count(),
    lecciones: await prisma.leccion.count(),
    preguntas: await prisma.pregunta.count(),
    flashcards: await prisma.flashcard.count(),
  };
  console.log("🎉 Seed completado en Turso:", counts);
  await prisma.$disconnect();
}

seed().catch(async (err) => {
  console.error("❌ Error en seed:", err);
  await prisma.$disconnect();
  process.exit(1);
});
