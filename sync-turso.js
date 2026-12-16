import "dotenv/config";
import { createClient } from "@libsql/client";

const url = process.env.TURSO_DATABASE_URL?.trim();
const authToken = process.env.TURSO_AUTH_TOKEN?.trim();

if (!url) {
  console.error("❌ Falta TURSO_DATABASE_URL en .env");
  process.exit(1);
}

const client = createClient({ url, authToken });

const statements = [
  `CREATE TABLE IF NOT EXISTS "Usuario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "rol" TEXT NOT NULL DEFAULT 'estudiante',
    "codigoEstudiante" TEXT,
    "documentoId" TEXT,
    "universidad" TEXT,
    "carrera" TEXT,
    "semestre" TEXT,
    "passwordHash" TEXT,
    "verificado" BOOLEAN NOT NULL DEFAULT false,
    "metodoVerificacion" TEXT,
    "codigoCursoUsado" TEXT,
    "fechaVerificacion" DATETIME,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "nivel" INTEGER NOT NULL DEFAULT 1,
    "rachaDias" INTEGER NOT NULL DEFAULT 1,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Usuario_email_key" ON "Usuario"("email")`,
  `ALTER TABLE "Usuario" ADD COLUMN "xp" INTEGER NOT NULL DEFAULT 0`,
  `ALTER TABLE "Usuario" ADD COLUMN "nivel" INTEGER NOT NULL DEFAULT 1`,
  `ALTER TABLE "Usuario" ADD COLUMN "rachaDias" INTEGER NOT NULL DEFAULT 1`,
  `ALTER TABLE "Usuario" ADD COLUMN "creadoEn" DATETIME DEFAULT '2026-01-01 00:00:00'`,
  `ALTER TABLE "Usuario" ADD COLUMN "rol" TEXT NOT NULL DEFAULT 'estudiante'`,
  `ALTER TABLE "Usuario" ADD COLUMN "codigoEstudiante" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "documentoId" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "universidad" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "carrera" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "semestre" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "passwordHash" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "verificado" BOOLEAN NOT NULL DEFAULT false`,
  `ALTER TABLE "Usuario" ADD COLUMN "metodoVerificacion" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "codigoCursoUsado" TEXT`,
  `ALTER TABLE "Usuario" ADD COLUMN "fechaVerificacion" DATETIME`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Usuario_codigoEstudiante_key" ON "Usuario"("codigoEstudiante")`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Usuario_documentoId_key" ON "Usuario"("documentoId")`,

  `CREATE TABLE IF NOT EXISTS "CodigoCurso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "codigo" TEXT NOT NULL,
    "nombreCurso" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "CodigoCurso_codigo_key" ON "CodigoCurso"("codigo")`,

  `CREATE TABLE IF NOT EXISTS "Modulo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "orden" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "subtitulo" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "icono" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "paginasPdf" TEXT NOT NULL,
    "estimadoMinutos" INTEGER NOT NULL DEFAULT 25
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "Modulo_slug_key" ON "Modulo"("slug")`,

  `CREATE TABLE IF NOT EXISTS "Leccion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "moduloId" INTEGER NOT NULL,
    "orden" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "resumen" TEXT NOT NULL,
    "contenidoJson" TEXT NOT NULL,
    "simuladorTipo" TEXT,
    "simuladorPreset" TEXT,
    CONSTRAINT "Leccion_moduloId_fkey" FOREIGN KEY ("moduloId") REFERENCES "Modulo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE IF NOT EXISTS "Pregunta" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "moduloId" INTEGER NOT NULL,
    "tipo" TEXT NOT NULL DEFAULT 'multiple',
    "dificultad" TEXT NOT NULL DEFAULT 'basico',
    "enunciado" TEXT NOT NULL,
    "opcionesJson" TEXT NOT NULL,
    "respuestaCorrecta" TEXT NOT NULL,
    "explicacion" TEXT NOT NULL,
    "formulaRelacionada" TEXT,
    CONSTRAINT "Pregunta_moduloId_fkey" FOREIGN KEY ("moduloId") REFERENCES "Modulo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE IF NOT EXISTS "Flashcard" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "moduloId" INTEGER NOT NULL,
    "frente" TEXT NOT NULL,
    "reverso" TEXT NOT NULL,
    "formula" TEXT,
    "ejemplo" TEXT,
    CONSTRAINT "Flashcard_moduloId_fkey" FOREIGN KEY ("moduloId") REFERENCES "Modulo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,

  `CREATE TABLE IF NOT EXISTS "ProgresoLeccion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "leccionId" INTEGER NOT NULL,
    "completado" BOOLEAN NOT NULL DEFAULT false,
    "notas" TEXT NOT NULL DEFAULT '',
    "actualizadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProgresoLeccion_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProgresoLeccion_leccionId_fkey" FOREIGN KEY ("leccionId") REFERENCES "Leccion" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "ProgresoLeccion_usuarioId_leccionId_key" ON "ProgresoLeccion"("usuarioId", "leccionId")`,

  `CREATE TABLE IF NOT EXISTS "IntentoQuiz" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "preguntaId" INTEGER,
    "moduloId" INTEGER NOT NULL,
    "esCorrecta" BOOLEAN NOT NULL,
    "respuestaUsuario" TEXT NOT NULL,
    "xpGanado" INTEGER NOT NULL DEFAULT 0,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "IntentoQuiz_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "IntentoQuiz_preguntaId_fkey" FOREIGN KEY ("preguntaId") REFERENCES "Pregunta" ("id") ON DELETE SET NULL ON UPDATE CASCADE
  )`,

  `CREATE TABLE IF NOT EXISTS "ProgresoFlashcard" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "flashcardId" INTEGER NOT NULL,
    "nivelDominio" TEXT NOT NULL DEFAULT 'nuevo',
    "vecesRepasada" INTEGER NOT NULL DEFAULT 0,
    "ultimaRevision" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProgresoFlashcard_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProgresoFlashcard_flashcardId_fkey" FOREIGN KEY ("flashcardId") REFERENCES "Flashcard" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "ProgresoFlashcard_usuarioId_flashcardId_key" ON "ProgresoFlashcard"("usuarioId", "flashcardId")`,

  `CREATE TABLE IF NOT EXISTS "SimulacionGuardada" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "usuarioId" INTEGER NOT NULL,
    "tipo" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "datosJson" TEXT NOT NULL,
    "resultadoJson" TEXT NOT NULL,
    "creadoEn" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SimulacionGuardada_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "Usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  )`,
];

async function sync() {
  console.log("Sincronizando esquema con Turso...");
  for (const sql of statements) {
    try {
      await client.execute(sql);
    } catch (err) {
      if (sql.startsWith("ALTER TABLE") && err.message?.includes("duplicate column name")) {
        continue;
      }
      throw err;
    }
  }
  const tables = await client.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name");
  console.log("✅ Esquema sincronizado en Turso. Tablas:", tables.rows.map((r) => r.name));
  await client.close();
}

sync().catch((err) => {
  console.error("❌ Error al sincronizar:", err);
  process.exit(1);
});
