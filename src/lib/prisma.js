import "dotenv/config";
import { PrismaLibSql } from "@prisma/adapter-libsql"; // <-- Cambiado aquí
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaLibSql({ // <-- Cambiado aquí también
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const prisma = globalThis.__prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}

export { prisma };
export default prisma;

