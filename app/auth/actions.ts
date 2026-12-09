"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import {
  buscarUsuarioPorNombre,
  cerrarSesion,
  crearSesion,
  registrarUsuario,
  verificarPassword,
} from "@/lib/auth";

export type EstadoAuth = {
  error: string | null;
};

const esquemaRegistro = z.object({
  nombre: z.string().trim().min(2, "Escribe tu nombre completo").max(100),
  usuario: z
    .string()
    .trim()
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(40)
    .regex(
      /^[a-zA-Z0-9_.-]+$/,
      "Solo letras, números, puntos o guiones sin espacios"
    ),
  password: z
    .string()
    .min(4, "La contraseña debe tener al menos 4 caracteres")
    .max(100),
});

const esquemaLogin = z.object({
  usuario: z.string().trim().min(1, "Escribe tu usuario"),
  password: z.string().min(1, "Escribe tu contraseña"),
});

export async function registrarAction(
  _estado: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const datos = {
    nombre: String(formData.get("nombre") ?? ""),
    usuario: String(formData.get("usuario") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const validacion = esquemaRegistro.safeParse(datos);
  if (!validacion.success) {
    return { error: validacion.error.issues[0].message };
  }

  const existente = await buscarUsuarioPorNombre(validacion.data.usuario);
  if (existente) {
    return { error: "Ese nombre de usuario ya está ocupado, elige otro." };
  }

  const nuevoUsuario = await registrarUsuario(validacion.data);
  await crearSesion(nuevoUsuario);
  redirect("/notas");
}

export async function loginAction(
  _estado: EstadoAuth,
  formData: FormData
): Promise<EstadoAuth> {
  const datos = {
    usuario: String(formData.get("usuario") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const validacion = esquemaLogin.safeParse(datos);
  if (!validacion.success) {
    return { error: validacion.error.issues[0].message };
  }

  const usuarioDb = await buscarUsuarioPorNombre(validacion.data.usuario);
  if (!usuarioDb || !verificarPassword(validacion.data.password, usuarioDb.password)) {
    return { error: "Usuario o contraseña incorrectos." };
  }

  await crearSesion({
    id: usuarioDb.id,
    nombre: usuarioDb.nombre,
    usuario: usuarioDb.usuario,
  });
  redirect("/notas");
}

export async function logoutAction() {
  await cerrarSesion();
  redirect("/login");
}