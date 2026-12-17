import { useEffect, useState } from "react";

export function formatearFechaArticulo(fecha: string | undefined): string {
  if (!fecha) return "";

  const date = new Date(fecha);
  if (isNaN(date.getTime())) return "";

  const res = new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
  }).format(date);

  return res;
}

export const RelojActual: React.FC = () => {
  const [ahora, setAhora] = useState<Date>(() => new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setAhora(new Date());
    }, 1000);

    // Limpia el intervalo cuando el componente se desmonta
    return () => clearInterval(intervalo);
  }, []);

  // Formato legible para el usuario (ej. 17:52:05)
  const horaFormateada = ahora.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  // Formato estándar ISO para el atributo dateTime (accesibilidad y SEO)
  const isoString = ahora.toISOString();

  return <time dateTime={isoString}>{horaFormateada}</time>;
};
