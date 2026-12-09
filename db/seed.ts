import "dotenv/config";
import { db } from "./index";
import { notas, usuarios } from "./schema";
import { hashearPassword } from "../lib/auth";

async function seed() {
  const [usuarioDemo] = await db
    .insert(usuarios)
    .values({
      nombre: "Usuario Demo",
      usuario: "demo",
      password: hashearPassword("1234"),
    })
    .onConflictDoNothing()
    .returning();

  if (usuarioDemo) {
    await db.insert(notas).values([
      {
        usuarioId: usuarioDemo.id,
        titulo: "Bienvenido a Notas App",
        contenido: "Esta es una nota de ejemplo creada automáticamente.",
      },
    ]);
  }

  console.log("Semilla aplicada correctamente.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Error al ejecutar seed:", err);
  process.exit(1);
});