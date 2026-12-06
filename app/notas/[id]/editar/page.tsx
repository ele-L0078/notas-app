import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { actualizarNotaAction } from "@/app/notas/actions";

async function FormularioEditar({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numeroId = Number(id);

  if (!Number.isInteger(numeroId) || numeroId <= 0) {
    notFound();
  }

  const nota = await obtenerNota(numeroId);

  if (!nota) {
    notFound();
  }

  return (
    <form action={actualizarNotaAction} className="mt-4 flex max-w-xl flex-col gap-4">
      <input type="hidden" name="id" value={nota.id} />
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={nota.titulo}
        placeholder="Título"
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={nota.contenido}
        placeholder="Contenido"
        className="rounded border p-2"
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Guardar cambios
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

export default function EditarNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Editar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando nota...</p>}>
        <FormularioEditar params={params} />
      </Suspense>
    </main>
  );
}