"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { Nota } from "@/lib/notas";
import { actualizarNotaAction } from "@/app/notas/actions";

export function FormularioEditarNota({ nota }: { nota: Nota }) {
  const [estado, accion, pendiente] = useActionState(actualizarNotaAction, {
    error: null,
    titulo: nota.titulo,
    contenido: nota.contenido,
  });

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      <input type="hidden" name="id" value={nota.id} />
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={estado.titulo}
        placeholder="Título"
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={estado.contenido}
        placeholder="Contenido"
        className="rounded border p-2"
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar cambios"}
        </button>
        <Link
          href={`/notas/${nota.id}`}
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}