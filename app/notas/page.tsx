import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { obtenerNotas } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";

async function ListaNotas({
  usuarioId,
  busqueda,
}: {
  usuarioId: number;
  busqueda?: string;
}) {
  const notas = await obtenerNotas(usuarioId, busqueda);
  const termino = busqueda?.trim() ?? "";

  return (
    <>
      {termino && (
        <p className="mt-4 text-sm text-zinc-500">
          {notas.length === 0
            ? `No se encontraron notas para "${termino}".`
            : `${notas.length} ${notas.length === 1 ? "nota coincide" : "notas coinciden"} con "${termino}".`}
        </p>
      )}
      <TablaNotas notas={notas} />
    </>
  );
}

export default async function NotasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  const { q } = await searchParams;
  const busqueda = q ?? "";

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/notas/nueva"
          className="inline-block w-fit rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Nueva nota
        </Link>
        <Suspense fallback={null}>
          <BuscadorNotas />
        </Suspense>
      </div>
      <Suspense key={busqueda} fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas usuarioId={sesion.id} busqueda={busqueda} />
      </Suspense>
    </main>
  );
}