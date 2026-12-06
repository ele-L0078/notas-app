"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const consultaUrl = searchParams.get("q") ?? "";

  const [texto, setTexto] = useState(consultaUrl);

  useEffect(() => {
    setTexto(consultaUrl);
  }, [consultaUrl]);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      const limpio = texto.trim();
      const params = new URLSearchParams(searchParams.toString());

      if (limpio) {
        params.set("q", limpio);
      } else {
        params.delete("q");
      }

      const queryString = params.toString();
      const destino = queryString ? `${pathname}?${queryString}` : pathname;
      const actual = searchParams.toString()
        ? `${pathname}?${searchParams.toString()}`
        : pathname;

      if (destino !== actual) {
        router.replace(destino, { scroll: false });
      }
    }, 300);

    return () => clearTimeout(temporizador);
  }, [texto, pathname, router, searchParams]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Buscar por título o contenido..."
      aria-label="Buscar notas"
      className="w-full max-w-sm rounded border p-2"
    />
  );
}