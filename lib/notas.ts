import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, (caracter) => `\\${caracter}`);
}

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
  const termino = busqueda?.trim() ?? "";

  if (!termino) {
    return db
      .select()
      .from(notas)
      .where(eq(notas.archivada, false))
      .orderBy(notas.id);
  }

  const patron = `%${escaparLike(termino)}%`;

  return db
    .select()
    .from(notas)
    .where(
      and(
        eq(notas.archivada, false),
        or(
          ilike(notas.titulo, patron, "\\"),
          ilike(notas.contenido, patron, "\\")
        )
      )
    )
    .orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud?: string | null;
  longitud?: string | null;
}) {
  await db.insert(notas).values({
    titulo: datos.titulo,
    contenido: datos.contenido,
    latitud: datos.latitud || null,
    longitud: datos.longitud || null,
  });
}

export async function actualizarNota(
  id: number,
  datos: { titulo: string; contenido: string }
) {
  await db
    .update(notas)
    .set({ titulo: datos.titulo, contenido: datos.contenido })
    .where(eq(notas.id, id));
}

export async function borrarNota(id: number) {
  await db.delete(notas).where(eq(notas.id, id));
}