"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { crearNota, actualizarNota, borrarNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
  latitud: z.string().trim().optional(),
  longitud: z.string().trim().optional(),
});

export type EstadoFormularioNota = {
  error: string | null;
  titulo: string;
  contenido: string;
  latitud?: string;
  longitud?: string;
};

export async function crearNotaAction(
  _estado: EstadoFormularioNota,
  formData: FormData
): Promise<EstadoFormularioNota> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const titulo = String(formData.get("titulo") ?? "");
  const contenido = String(formData.get("contenido") ?? "");
  const latitud = String(formData.get("latitud") ?? "");
  const longitud = String(formData.get("longitud") ?? "");

  const resultado = esquemaNota.safeParse({
    titulo,
    contenido,
    latitud,
    longitud,
  });

  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
      titulo,
      contenido,
      latitud,
      longitud,
    };
  }

  await crearNota({ ...resultado.data, usuarioId: sesion.id });
  revalidatePath("/notas");
  revalidatePath("/reporte");
  redirect("/notas");
}

export async function actualizarNotaAction(
  _estado: EstadoFormularioNota,
  formData: FormData
): Promise<EstadoFormularioNota> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const id = Number(formData.get("id"));
  const titulo = String(formData.get("titulo") ?? "");
  const contenido = String(formData.get("contenido") ?? "");

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID de nota inválido");
  }

  const resultado = esquemaNota.safeParse({ titulo, contenido });

  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
      titulo,
      contenido,
    };
  }

  await actualizarNota(id, sesion.id, resultado.data);
  revalidatePath("/notas");
  revalidatePath("/reporte");
  revalidatePath(`/notas/${id}`);
  revalidatePath(`/notas/${id}/editar`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(formData: FormData) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID de nota inválido");
  }

  await borrarNota(id, sesion.id);
  revalidatePath("/notas");
  revalidatePath("/reporte");
  redirect("/notas");
}