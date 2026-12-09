"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registrarAction, type EstadoAuth } from "@/app/auth/actions";

const estadoInicial: EstadoAuth = { error: null };

export default function RegistroPage() {
  const [estado, formAction, pendiente] = useActionState(
    registrarAction,
    estadoInicial
  );

  return (
    <main className="mx-auto max-w-md p-4 md:p-8">
      <h1 className="text-3xl font-bold">Crear cuenta</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Regístrate para guardar tus notas de forma privada.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        {estado.error && (
          <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {estado.error}
          </p>
        )}

        <div>
          <label htmlFor="nombre" className="block text-sm font-medium">
            Nombre completo
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            placeholder="ej. Elena Chávez"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="usuario" className="block text-sm font-medium">
            Nombre de usuario
          </label>
          <input
            id="usuario"
            name="usuario"
            type="text"
            required
            autoComplete="username"
            placeholder="ej. elena04"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="new-password"
            placeholder="Mínimo 4 caracteres"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={pendiente}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Registrando..." : "Registrarme"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-600">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="text-blue-600 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </main>
  );
}