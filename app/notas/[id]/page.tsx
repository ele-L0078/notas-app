import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";

function formatearFecha(fecha: Date) {
  return fecha.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Mexico_City",
  });
}

async function DetalleNota({ params }: { params: Promise<{ id: string }> }) {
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

  const tieneUbicacion = Boolean(nota.latitud && nota.longitud);
  const urlMapa = tieneUbicacion
    ? `https://www.google.com/maps?q=${encodeURIComponent(nota.latitud!)},${encodeURIComponent(nota.longitud!)}`
    : null;

  return (
    <>
      <h1 className="text-3xl font-bold">{nota.titulo}</h1>
      <p className="mt-4 whitespace-pre-wrap">{nota.contenido}</p>
      {tieneUbicacion && urlMapa && (
        <p className="mt-3 text-sm text-zinc-500">
          Ubicación: {nota.latitud}, {nota.longitud} ·{" "}
          <a
            href={urlMapa}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Ver en mapa
          </a>
        </p>
      )}
      <p className="mt-4 text-sm text-zinc-500">
        {formatearFecha(nota.creadaEn)}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/notas/${nota.id}/editar`}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Editar
        </Link>
        <Link
          href={`/notas/${nota.id}/borrar`}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Borrar
        </Link>
        <Link
          href="/notas"
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Volver a notas
        </Link>
      </div>
    </>
  );
}

export default function NotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="p-4 md:p-8">
      <Suspense fallback={<p>Cargando nota...</p>}>
        <DetalleNota params={params} />
      </Suspense>
    </main>
  );
}