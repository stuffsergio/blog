import { useEffect, useState } from "react";
import { type Articulo, type ArticuloPreview } from "../modelos/Articulo";
import { obtenerTodosArticulos } from "../api/articles";

export default function Buscador() {
  const [listaArticulos, setListaArticulos] = useState<Articulo[]>([]);

  useEffect(() => {
    const cargarDatos = async () => {
      const data: Articulo[] = await obtenerTodosArticulos();
      setListaArticulos(data);
    };
    cargarDatos();
  }, []);

  return (
    <div>
      <h1>Buscador</h1>

      <div className="flex flex-col justify-baseline items-start gap-10 px-50 py-20">
        {listaArticulos.map((a: Articulo) => (
          <div
            key={a.id}
            className="flex flex-col justify-baseline items-start gap-2"
          >
            <div className="flex flex-col justify-baseline items-start gap-1">
              <h3 className="text-lg font-bold">{a.titulo}</h3>
              <p>{a.resumen}</p>
              <p className="text-sm">{a.estado}</p>
            </div>
            <p>{a.creadoEn}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
