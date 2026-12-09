"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { crearNotaAction } from "@/app/notas/actions";

export function FormularioCrearNota() {
  const [estado, accion, pendiente] = useActionState(crearNotaAction, {
    error: null,
    titulo: "",
    contenido: "",
    latitud: "",
    longitud: "",
  });

  const [latitud, setLatitud] = useState(estado.latitud ?? "");
  const [longitud, setLongitud] = useState(estado.longitud ?? "");
  const [obteniendoUbicacion, setObteniendoUbicacion] = useState(false);
  const [mensajeUbicacion, setMensajeUbicacion] = useState<string | null>(null);

  function obtenerUbicacion() {
    if (!("geolocation" in navigator)) {
      setMensajeUbicacion("Este navegador no soporta geolocalización.");
      return;
    }

    setObteniendoUbicacion(true);
    setMensajeUbicacion("Buscando ubicación...");

    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        setLatitud(posicion.coords.latitude.toFixed(6));
        setLongitud(posicion.coords.longitude.toFixed(6));
        setMensajeUbicacion("Ubicación obtenida.");
        setObteniendoUbicacion(false);
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setMensajeUbicacion("Permiso de ubicación denegado en el celular.");
        } else if (error.code === error.TIMEOUT) {
          setMensajeUbicacion("Tardó mucho en responder el GPS. Intenta de nuevo.");
        } else {
          setMensajeUbicacion("No se pudo obtener la ubicación.");
        }
        setObteniendoUbicacion(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  }

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={estado.titulo}
        placeholder="Título"
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={estado.contenido}
        placeholder="Contenido"
        className="rounded border p-2"
      />
      <input type="hidden" name="latitud" value={latitud} />
      <input type="hidden" name="longitud" value={longitud} />
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={obtenerUbicacion}
            disabled={obteniendoUbicacion}
            className="rounded border px-3 py-2 text-sm hover:bg-zinc-100 disabled:opacity-50 dark:hover:bg-zinc-800"
          >
            {obteniendoUbicacion
              ? "Obteniendo ubicación..."
              : "Adjuntar ubicación"}
          </button>
          {latitud && longitud && (
            <span className="text-sm text-zinc-500">
              {latitud}, {longitud}
            </span>
          )}
        </div>
        {mensajeUbicacion && (
          <p className="text-sm text-zinc-500">{mensajeUbicacion}</p>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar"}
        </button>
        <Link
          href="/notas"
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}