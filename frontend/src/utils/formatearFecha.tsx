export function formatearFechaArticulo(fecha: string | Date): string {
  if (!fecha) return "";

  const date = new Date(fecha);
  if (isNaN(date.getTime())) return "";

  const res = new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
  }).format(date);

  return res;
}
