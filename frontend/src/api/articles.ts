import { type Articulo } from "../modelos/Articulo";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function obtenerTodosArticulos(): Promise<Articulo[]> {
  const res = await fetch(`${BACKEND_URL}/api/articulos/todos`);
  const data = await res.json();

  return data;
}
