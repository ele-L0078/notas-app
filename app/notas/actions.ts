"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { crearNota, actualizarNota, borrarNota } from "@/lib/notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

export type EstadoFormularioNota = {
  error: string | null;
  titulo: string;
  contenido: string;
};

export async function crearNotaAction(
  _estado: EstadoFormularioNota,
  formData: FormData
): Promise<EstadoFormularioNota> {
  const titulo = String(formData.get("titulo") ?? "");
  const contenido = String(formData.get("contenido") ?? "");

  const resultado = esquemaNota.safeParse({ titulo, contenido });

  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
      titulo,
      contenido,
    };
  }

  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas");
}

export async function actualizarNotaAction(
  _estado: EstadoFormularioNota,
  formData: FormData
): Promise<EstadoFormularioNota> {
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

  await actualizarNota(id, resultado.data);
  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  revalidatePath(`/notas/${id}/editar`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID de nota inválido");
  }

  await borrarNota(id);
  revalidatePath("/notas");
  redirect("/notas");
}