import { type Articulo } from "../modelos/Articulo";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

if (!BACKEND_URL)
  throw new Error("La variable de entorno BACKEND_URL no está definida");

export async function obtenerTodosArticulos(
  signal?: AbortSignal,
): Promise<Articulo[]> {
  const res = await fetch(`${BACKEND_URL}/api/articulos/todos`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    signal,
  });

  if (!res.ok) {
    throw new Error(
      `Error al obtener artículos: ${res.status} - ${res.statusText}`,
    );
  }

  const data: unknown = await res.json();
  console.log(data);

  if (!Array.isArray(data)) {
    throw new Error("El formato de respuesta del servidor no es válido");
  }

  return data as Articulo[];
}

export async function obtenerArticuloPorId(id: number, signal?: AbortSignal) {
  const res = await fetch(`${BACKEND_URL}/api/articulos/${id}`, {
    method: "GET",
    headers: { ContentType: "application/json" },
    signal,
  });

  if (!res.ok)
    throw new Error(
      `Error al obtener articulo ${id}: ${res.status} - ${res.statusText}`,
    );

  const data = await res.json();
  console.log(data);

  return data as Articulo;
}

export async function crearArticulo(
  info: any,
  signal?: AbortSignal,
): Promise<Articulo> {
  const res = await fetch(`${BACKEND_URL}/api/articulos`, {
    method: "POST",
    body: info,
    signal,
  });

  if (!res.ok)
    throw new Error(
      `Error al crear un nuevo artículo: ${res.status} - ${res.statusText}`,
    );

  const data = await res.json();
  console.log(data);

  return data as Articulo;
}
