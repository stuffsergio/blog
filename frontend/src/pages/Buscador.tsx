import { useEffect, useState } from "react";
import { type Articulo, type ArticuloPreview } from "../modelos/Articulo";
import { obtenerTodosArticulos } from "../api/articles";
import { MorphGooey, SvgMorph } from "../components/ui/SvgMorph";
import { ComponentMorph } from "../components/ui/ComponentMorph";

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
    <div className="relative">
      <h1>Buscador</h1>

      <div className="flex flex-col justify-baseline items-start gap-10 px-50 py-20">
        {listaArticulos.map((a) => (
          <div
            key={a.id}
            className="flex flex-col justify-baseline items-start gap-2"
          >
            <div className="flex flex-col justify-baseline items-start gap-1">
              <h3 className="text-lg font-bold">{a.titulo}</h3>
              <p>{a.resumen}</p>
              <p className="text-sm">{a.estado}</p>
            </div>
            <time dateTime={a.creadoEn}>{a.creadoEn}</time>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start gap-5 p-10">
        <h3>Pruebas</h3>
        <SvgMorph />
        <MorphGooey />
        <ComponentMorph
          childrenInicial={<ChildrenInit />}
          childrenFinal={(cerrar) => <ChildrenEnd onCerrar={cerrar} />}
        />
      </div>
    </div>
  );
}

function ChildrenInit() {
  return <div>Abrir Tarjeta</div>;
}

function ChildrenEnd({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div>
      <p>Tarjeta abierta</p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onCerrar();
        }}
      >
        Cerrar
      </button>
    </div>
  );
}
