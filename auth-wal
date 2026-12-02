import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql'; // <-- Cambiado

const adapter = new PrismaLibSql({ // <-- Cambiado
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Intentando conectar con Turso...");
  try {
    const nuevoUsuario = await prisma.usuario.create({
      data: {
        email: "prueba@ejemplo.com",
        name: "Usuario de Prueba"
      }
    });
    console.log("✅ Usuario creado con éxito:", nuevoUsuario);

    const usuarios = await prisma.usuario.findMany();
    console.log("📋 Usuarios en la base de datos:", usuarios);
  } catch (error) {
    console.error("❌ Error al conectar:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();