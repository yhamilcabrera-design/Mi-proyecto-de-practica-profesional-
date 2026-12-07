import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSql({
  url: "libsql://proyecto-de-ingsis-tauren.aws-us-east-1.turso.io",
  authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3OTY2NTA2MTgsImlkIjoiMDFhMjUwYjgtNzkwMS03MGZmLWI2ZTUtZTIzMmM3YmFhZjAzIiwia2lkIjoiamVIakMxMkhMM1duN3l6TXR4YXhxLWl0eWdqSGNzY19PUlJ6cmRUT1hwYyIsInJpZCI6ImViOWQ0MDE1LTNhZDUtNGVlNC05MDc0LTgyYTg2ZTNhYTAzNyJ9.xf972N0GRUZ87SX1TcpOHmBl6e7_iF3VCInHe5e6WWcruOXRHCo-5i8YkUj_ODbkKQ2B9A9RfJ-oSqPcom6iCg "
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