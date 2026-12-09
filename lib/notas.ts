import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas, usuarios } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

export type NotaConUsuario = Nota & {
  autorNombre: string;
  autorUsuario: string;
};

function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, (caracter) => `\\${caracter}`);
}

export async function obtenerNotas(
  usuarioId: number,
  busqueda?: string
): Promise<Nota[]> {
  const termino = busqueda?.trim() ?? "";

  if (!termino) {
    return db
      .select()
      .from(notas)
      .where(and(eq(notas.archivada, false), eq(notas.usuarioId, usuarioId)))
      .orderBy(notas.id);
  }

  const patron = `%${escaparLike(termino)}%`;

  return db
    .select()
    .from(notas)
    .where(
      and(
        eq(notas.archivada, false),
        eq(notas.usuarioId, usuarioId),
        or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))
      )
    )
    .orderBy(notas.id);
}

export async function obtenerNota(
  id: number,
  usuarioId: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db
    .select()
    .from(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
  return nota;
}

export async function crearNota(datos: {
  usuarioId: number;
  titulo: string;
  contenido: string;
  latitud?: string | null;
  longitud?: string | null;
}) {
  await db.insert(notas).values({
    usuarioId: datos.usuarioId,
    titulo: datos.titulo,
    contenido: datos.contenido,
    latitud: datos.latitud || null,
    longitud: datos.longitud || null,
  });
}

export async function actualizarNota(
  id: number,
  usuarioId: number,
  datos: { titulo: string; contenido: string }
) {
  await db
    .update(notas)
    .set({ titulo: datos.titulo, contenido: datos.contenido })
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
}

export async function borrarNota(id: number, usuarioId: number) {
  await db
    .delete(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
}

export async function obtenerReporteGlobalNotas(): Promise<NotaConUsuario[]> {
  return db
    .select({
      id: notas.id,
      usuarioId: notas.usuarioId,
      titulo: notas.titulo,
      contenido: notas.contenido,
      latitud: notas.latitud,
      longitud: notas.longitud,
      archivada: notas.archivada,
      creadaEn: notas.creadaEn,
      autorNombre: usuarios.nombre,
      autorUsuario: usuarios.usuario,
    })
    .from(notas)
    .innerJoin(usuarios, eq(notas.usuarioId, usuarios.id))
    .where(eq(notas.archivada, false))
    .orderBy(notas.id);
}