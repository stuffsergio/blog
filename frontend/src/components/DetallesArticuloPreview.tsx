import { type Articulo } from "../modelos/Articulo";
import { formatearFechaArticulo } from "../utils/formatearFecha";
import { Squircle } from "@squircle-js/react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export function DetallesArticuloPreview({ a }: { a: Articulo }) {
  const estadosEstilo = {
    borrador: "bg-(--gray-600) border-(--shade-900) text-(--shade-900)",
    revision: "bg-(--gray-600) border-(--shade-900) text-(--shade-900)",
    publicar:
      "bg-(--accent-color) border-(--secondary-color) text-(--shade-900)",
    archivar:
      "bg-(--secondary-color) border-(--accent-color) text-(--shade-color)",
  };

  return (
    <Squircle
      cornerRadius={30}
      cornerSmoothing={1}
      key={a.id}
      className="w-[50dvw] flex flex-row justify-baseline items-start p-5 gap-4 bg-(--gray-600)"
    >
      <Squircle
        cornerRadius={18}
        cornerSmoothing={1}
        className="w-15 h-15 shrink-0 overflow-hidden"
      >
        {a.imagen == null ? (
          <div className="size-full bg-(--shade-900)"></div>
        ) : (
          <img
            src={`${BACKEND_URL}/uploads/${a.imagen}`}
            alt={`${a.id} - imagen`}
            className="size-full object-cover"
          />
        )}
      </Squircle>

      <div className="w-full flex flex-row justify-between items-start">
        <div className="flex flex-col justify-baseline items-start gap-1">
          <h3 className="text-lg font-bold">{a.titulo}</h3>
          <div className="flex flex-row justify-between items-center">
            <p className="text-sm line-clamp-1">{a.resumen}</p>
            <time
              dateTime={a.created_at}
              id="mono"
              className="text-xs text-(--gray-600) pr-2"
            >
              {formatearFechaArticulo(a.created_at)}
            </time>
          </div>
        </div>

        <Squircle
          cornerRadius={14}
          cornerSmoothing={1}
          className="flex flex-row items-baseline justify-center gap-3 bg-(--shade-900) p-1 rounded-full"
        >
          <Squircle cornerRadius={10} cornerSmoothing={1}>
            <p
              id="mono"
              className={`px-2 pt-1.5 pb-1 text-xs border-none inset-shadow-xs inset-shadow-white/60
                          ${estadosEstilo[a.estado]}
                        `}
            >
              {a.estado}
            </p>
          </Squircle>
          <p className="text-white text-xs pr-2">{a.tiempo_lectura} min</p>
        </Squircle>
      </div>
    </Squircle>
  );
}
