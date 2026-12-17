import { useState, useCallback } from "react";

interface Identifiable {
  id: string | number;
}

export interface Sugerido {
  id: number;
  titulo: string;
  created_at: string;
  tiempoLectura: number;
}

export function useRecentCache<Sugerido extends Identifiable>(
  key: string,
  maxLength: number = 3,
) {
  // Lógica de guardado de los últimos 5 elementos
  const [items, setItems] = useState<Sugerido[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const guardados = localStorage.getItem(key);
      return guardados ? (JSON.parse(guardados) as Sugerido[]) : [];
    } catch (err) {
      console.error("Error leyendo localStorage: ", err);
      return [];
    }
  });

  const guardarUltimos = useCallback(
    (listaCompleta: Sugerido[]) => {
      const ultimos = listaCompleta.slice(-maxLength).reverse();
      setItems(ultimos);

      try {
        window.localStorage.setItem(key, JSON.stringify(ultimos));
      } catch (err) {
        console.error("Error guardando en localStorage: ", err);
      }
    },
    [key, maxLength],
  );

  const limpiarCache = useCallback(() => {
    window.localStorage.removeItem(key);
    setItems([]);
  }, [key]);

  return { items, guardarUltimos, limpiarCache };
}
