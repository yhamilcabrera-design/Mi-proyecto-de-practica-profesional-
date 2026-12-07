import 'dotenv/config';
import { execSync } from 'child_process';

console.log("Sincronizando esquema con Turso...");

try {
  // Prisma leerá la URL y el token desde la configuración y el .env
  execSync('npx prisma db push', { stdio: 'inherit' });
  console.log("✅ ¡Tabla creada exitosamente en Turso!");
} catch (error) {
  console.error("❌ Error al sincronizar:", error.message);
}