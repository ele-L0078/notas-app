import { redirect } from "next/navigation";
import { obtenerSesion } from "@/lib/auth";
import { FormularioCrearNota } from "@/components/FormularioCrearNota";

export default async function NuevaNotaPage() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/login");

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Nueva nota</h1>
      <FormularioCrearNota />
    </main>
  );
}