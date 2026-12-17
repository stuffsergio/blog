import { Link, useParams } from "react-router-dom";
import type { Articulo } from "../modelos/Articulo";
import type { Sugerido } from "../utils/CacheLogic";
import { useEffect, useState } from "react";
import { obtenerArticuloPorId } from "../api/articles";
import { useRecentCache } from "../utils/CacheLogic";
import EsqueletoDetalles from "../components/ui/EsqueletoDetalles";
import { formatearFechaArticulo, RelojActual } from "../utils/formatearFecha";
import { Redo, Clock } from "../assets/svg/Icons";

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
    <div className="min-h-screen mx-auto w-[90dvw] sm:w-[75dvw] md:w-[65dvw] lg:w-[55dvw] flex flex-col justify-between gap-10 px-5 py-10">
      <div className="flex flex-col gap-10">
        {/* parte superior */}
        <div id="mono" className="flex flex-col gap-6">
          <Link to={"/buscar"} className="flex flex-row items-center gap-2">
            <Redo size={16} className="" />
            <p>back</p>
          </Link>
          {/* cabecera: fecha + contador palabras + tiempo lectura */}
          <div
            id="mono"
            className="flex flex-row justify-between items-center text-sm text-(--shade-300)/70"
          >
            <time dateTime={articulo?.created_at}>
              {formatearFechaArticulo(articulo?.created_at)}
            </time>
            <div className="flex flex-row items-center gap-4">
              <span>609 palabras</span>
              <div className="flex flex-row items-center gap-2">
                <Clock size={18} />
                <span>3 min</span>
              </div>
            </div>
          </div>

          {/* artículo completo */}
          {loading ? (
            <EsqueletoDetalles />
          ) : (
            <div className="flex flex-col gap-10">
              {/* parte del título + índice */}
              <div className="flex flex-col gap-8 text-(--shade-900)">
                <h1 className="text-6xl font-bold">{articulo?.titulo}</h1>
                <h4 className="text-2xl">{articulo?.subtitulo}</h4>
              </div>
              {/* cuerpo */}
              <div>
                <p className="text-(--shade-300) text-sm">{articulo?.cuerpo}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* footer */}
      <div className="flex flex-col gap-10">
        {/* more articles */}
        <div className="flex flex-col gap-4">
          {sugeridos.map((s: any) => (
            <DetallesSugeridos key={s.id} s={s} />
          ))}
        </div>
        {/* usuario + hora actual */}
        <div
          id="mono"
          className="flex flex-row justify-between items-center text-sm text-(--shade-300)/70"
        >
          <a href="https://github.com/stuffsergio">stuffsergio</a>
          <div>
            <RelojActual />
          </div>
        </div>
      </div>
    </div>
  );
}

function DetallesSugeridos({ s }: { s: Sugerido }) {
  return (
    <Link
      to={`/detalles/${s.id}`}
      key={s.id}
      className="flex flex-row justify-between items-center"
    >
      <div className="flex flex-row items-baseline gap-40">
        <time
          dateTime={s.created_at}
          id="mono"
          className="text-(--shade-300)/60"
        >
          {formatearFechaArticulo(s.created_at)}
        </time>
        <p className="font-bold">{s.titulo}</p>
      </div>
      <div
        id="mono"
        className="flex flex-row items-center gap-2 text-(--shade-300)/60"
      >
        <Clock size={18} />
        <span>3 min</span>
      </div>
    </Link>
  );
}
