import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";
import { borrarNotaAction } from "@/app/notas/actions";

async function ConfirmarBorrado({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const { id } = await params;
  const numeroId = Number(id);

  if (!Number.isInteger(numeroId) || numeroId <= 0) {
    notFound();
  }

  const nota = await obtenerNota(numeroId, sesion.id);

  if (!nota) {
    notFound();
  }

  return (
    <div className="mt-4 max-w-xl rounded-lg border p-4">
      <p>
        ¿Seguro que deseas borrar la nota <strong>{nota.titulo}</strong>? Esta
        acción no se puede deshacer.
      </p>
      <form action={borrarNotaAction} className="mt-4 flex flex-wrap gap-3">
        <input type="hidden" name="id" value={nota.id} />
        <button
          type="submit"
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Confirmar borrado
        </button>
        <Link
          href={`/notas/${nota.id}`}
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </form>
    </div>
  );
}

export default function BorrarNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Borrar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando nota...</p>}>
        <ConfirmarBorrado params={params} />
      </Suspense>
    </main>
  );
}