import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";
import { FormularioEditarNota } from "@/components/FormularioEditarNota";

async function ContenidoEditar({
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

  return <FormularioEditarNota key={nota.id} nota={nota} />;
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
        <ContenidoEditar params={params} />
      </Suspense>
    </main>
  );
}