import Link from "next/link";

export default function Home() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <p className="mt-2 text-zinc-600">
        Guarda, organiza y consulta tus notas desde cualquier lugar.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/notas"
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Ir a mis notas
        </Link>
        <Link
          href="/login"
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Iniciar sesión
        </Link>
      </div>
    </main>
  );
}