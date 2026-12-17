import { useParams } from "react-router-dom";
import type { Articulo } from "../modelos/Articulo";
import type { Sugerido } from "../utils/CacheLogic";
import { useEffect, useState } from "react";
import { obtenerArticuloPorId } from "../api/articles";
import { useRecentCache } from "../utils/CacheLogic";
import { Esqueleto } from "../components/ui/Esqueleto";

export default function Detalles() {
  const { id } = useParams<{ id: string | undefined }>();
  const [articulo, setArticulo] = useState<Articulo>();
  const { items: sugeridos } = useRecentCache<Articulo>("recientes", 3);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // cargar articulo por el id --> ej.: /detalles/{id}
    let activo = true;
    const cargarArticulo = async () => {
      try {
        // comprobar que es number el id de la ruta
        const idArticulo = Number(id);
        if (Number.isNaN(idArticulo))
          console.error("Error en la ruta: ", idArticulo);
        const data: Articulo = await obtenerArticuloPorId(idArticulo);

        if (activo && data) setArticulo(data);
      } catch (err) {
        console.error("Error en la petición: ", err);
      } finally {
        if (activo) setLoading(false);
      }
    };

    cargarArticulo();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <div className="h-screen">
      {/* parte superior */}
      <div></div>
      {loading ? (
        <Esqueleto i={3} />
      ) : (
        <div>
          {/* parte del título + índice */}
          <div>
            <h1>{articulo?.titulo}</h1>
            <h4>{articulo?.subtitulo}</h4>
          </div>
          {/* cuerpo */}
          <div>
            <p>{articulo?.cuerpo}</p>
          </div>
        </div>
      )}
      {/* footer */}
      <div>
        {/* more articles */}
        <div className="flex flex-col gap-6">
          {sugeridos.map((s: any) => (
            <DetallesSugeridos key={s.id} s={s} />
          ))}
        </div>
        {/* usuario + hora actual */}
        <div></div>
      </div>
    </div>
  );
}

function DetallesSugeridos({ s }: { s: Sugerido }) {
  return (
    <div key={s.id}>
      <time dateTime={s.fecha}>{s.fecha}</time>
    </div>
  );
}
