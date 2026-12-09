"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type EstadoAuth } from "@/app/auth/actions";

const estadoInicial: EstadoAuth = { error: null };

export default function LoginPage() {
  const [estado, formAction, pendiente] = useActionState(
    loginAction,
    estadoInicial
  );

  return (
    <main className="mx-auto max-w-md p-4 md:p-8">
      <h1 className="text-3xl font-bold">Iniciar sesión</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Ingresa con tu cuenta para ver y administrar tus notas.
      </p>

      <form action={formAction} className="mt-6 space-y-4">
        {estado.error && (
          <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {estado.error}
          </p>
        )}

        <div>
          <label htmlFor="usuario" className="block text-sm font-medium">
            Usuario
          </label>
          <input
            id="usuario"
            name="usuario"
            type="text"
            required
            autoComplete="username"
            placeholder="ej. elena"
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
            autoComplete="current-password"
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>

        <button
          type="submit"
          disabled={pendiente}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-600">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="text-blue-600 hover:underline">
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}