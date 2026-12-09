import Link from "next/link";
import { obtenerSesion } from "@/lib/auth";
import { logoutAction } from "@/app/auth/actions";

export async function NavUsuario() {
  const sesion = await obtenerSesion();

  return (
    <div className="flex items-center gap-4 text-sm">
      {sesion ? (
        <>
          <span className="text-zinc-500">
            Hola, <strong>{sesion.nombre}</strong>
          </span>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded border px-3 py-1 text-red-600 hover:bg-red-50 dark:hover:bg-zinc-800"
            >
              Cerrar sesión
            </button>
          </form>
        </>
      ) : (
        <>
          <Link href="/login" className="text-blue-600 hover:underline">
            Iniciar sesión
          </Link>
          <Link
            href="/registro"
            className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
          >
            Registrarse
          </Link>
        </>
      )}
    </div>
  );
}