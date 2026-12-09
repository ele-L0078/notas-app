import { cookies } from "next/headers";
import crypto from "crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { usuarios } from "@/db/schema";

const NOMBRE_COOKIE = "notas_sesion";
const SECRETO = process.env.AUTH_SECRET || "clave-secreta-notas-app-2026";

export type UsuarioSesion = {
  id: number;
  nombre: string;
  usuario: string;
};

export function hashearPassword(password: string): string {
  const sal = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, sal, 64).toString("hex");
  return `${sal}:${hash}`;
}

export function verificarPassword(password: string, guardado: string): boolean {
  const [sal, hashOriginal] = guardado.split(":");
  if (!sal || !hashOriginal) return false;
  const hashPrueba = crypto.scryptSync(password, sal, 64).toString("hex");
  return crypto.timingSafeEqual(
    Buffer.from(hashOriginal, "hex"),
    Buffer.from(hashPrueba, "hex")
  );
}

function firmarPayload(datos: UsuarioSesion): string {
  const payload = Buffer.from(JSON.stringify(datos)).toString("base64url");
  const firma = crypto
    .createHmac("sha256", SECRETO)
    .update(payload)
    .digest("base64url");
  return `${payload}.${firma}`;
}

function leerToken(token: string): UsuarioSesion | null {
  const [payload, firma] = token.split(".");
  if (!payload || !firma) return null;
  const firmaEsperada = crypto
    .createHmac("sha256", SECRETO)
    .update(payload)
    .digest("base64url");
  if (firma !== firmaEsperada) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export async function crearSesion(usuario: UsuarioSesion) {
  const cookieStore = await cookies();
  cookieStore.set(NOMBRE_COOKIE, firmarPayload(usuario), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 días
  });
}

export async function cerrarSesion() {
  const cookieStore = await cookies();
  cookieStore.delete(NOMBRE_COOKIE);
}

export async function obtenerSesion(): Promise<UsuarioSesion | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(NOMBRE_COOKIE)?.value;
  if (!token) return null;
  return leerToken(token);
}

export async function buscarUsuarioPorNombre(usuario: string) {
  const [encontrado] = await db
    .select()
    .from(usuarios)
    .where(eq(usuarios.usuario, usuario.toLowerCase().trim()));
  return encontrado;
}

export async function registrarUsuario(datos: {
  nombre: string;
  usuario: string;
  password: string;
}): Promise<UsuarioSesion> {
  const [nuevo] = await db
    .insert(usuarios)
    .values({
      nombre: datos.nombre.trim(),
      usuario: datos.usuario.toLowerCase().trim(),
      password: hashearPassword(datos.password),
    })
    .returning({
      id: usuarios.id,
      nombre: usuarios.nombre,
      usuario: usuarios.usuario,
    });
  return nuevo;
}