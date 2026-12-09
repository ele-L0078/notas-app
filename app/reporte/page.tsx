import { Suspense } from "react";
import { connection } from "next/server";
import { obtenerReporteGlobalNotas } from "@/lib/notas";

async function TablaReporteGlobal() {
  await connection();
  const notas = await obtenerReporteGlobalNotas();

  return (
    <>
      <p className="mt-1 text-sm text-zinc-500">
        Vista de auditoría con autor por nota ({notas.length} en total)
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse border text-left text-sm">
          <thead>
            <tr className="bg-zinc-100 dark:bg-zinc-800">
              <th className="border p-2">ID</th>
              <th className="border p-2">Usuario</th>
              <th className="border p-2">Título</th>
              <th className="border p-2">Contenido</th>
              <th className="border p-2">Ubicación</th>
            </tr>
          </thead>
          <tbody>
            {notas.map((nota) => (
              <tr key={nota.id}>
                <td className="border p-2">{nota.id}</td>
                <td className="border p-2">
                  {nota.autorNombre} (@{nota.autorUsuario})
                </td>
                <td className="border p-2">{nota.titulo}</td>
                <td className="border p-2">{nota.contenido}</td>
                <td className="border p-2">
                  {nota.latitud && nota.longitud
                    ? `${nota.latitud}, ${nota.longitud}`
                    : "Sin ubicación"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function ReportePage() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Reporte global de notas</h1>
      <Suspense fallback={<p className="mt-4">Cargando reporte...</p>}>
        <TablaReporteGlobal />
      </Suspense>
    </main>
  );
}