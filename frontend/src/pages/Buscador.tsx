import { useCallback, useEffect, useState } from "react";
import { type Articulo } from "../modelos/Articulo";
import { obtenerTodosArticulos } from "../api/articles";
import { ComponentMorph } from "../components/ui/ComponentMorph";
import { Esqueleto } from "../components/ui/Esqueleto";
import { SideBar } from "../components/SideBar";
import { DetallesArticuloPreview } from "../components/DetallesArticuloPreview";
import { Home, Menu, PlusShape, Settings, X } from "../assets/svg/Icons";
import { Link } from "react-router-dom";
import { AsciiReveal } from "ascii-reveal";

const list = [
  { icon: <Home />, content: "Home", ruta: "buscar" },
  { icon: <PlusShape />, content: "Crear", ruta: "" },
];

export default function Buscador() {
  const [listaArticulos, setListaArticulos] = useState<Articulo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Lógica de filtrado por búsqueda
  const [busquedaRecibida, setBusquedaRecibida] = useState<string>();
  const manejarBusqueda = useCallback((query: string) => {
    setBusquedaRecibida(query);
    console.log("Busqueda recibida: ", query);
  }, []);

  useEffect(() => {
    let activo = true;

    const cargarDatos = async () => {
      try {
        const data: Articulo[] = await obtenerTodosArticulos();

        if (activo) {
          setListaArticulos(data ?? []);
        }
      } catch (error) {
        console.error("Error cargando los artículos:", error);
      } finally {
        if (activo) {
          setLoading(false);
        }
      }
    };

    cargarDatos();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <div className="relative grid grid-cols-4 py-20 px-20">
      <div className="min-h-[70dvh] max-h-[70dvh] min-w-0 flex flex-col justify-between">
        <SideBar onBuscar={manejarBusqueda} />

        <ComponentMorph
          fullWidth
          childrenInicial={<ChildrenInit />}
          childrenFinal={(cerrar) => <ChildrenEnd onCerrar={cerrar} />}
        />
      </div>

      <div className="w-fit flex flex-col items-baseline px-20">
        <h3 className="text-2xl font-bold">Artículos</h3>
        <AsciiReveal
          loading={loading}
          className="flex flex-col-reverse items-start gap-6 pt-7"
        >
          {loading ? (
            // SKELETONS
            Array.from({ length: 4 }, (_, i) => <Esqueleto key={i} i={i} />)
          ) : listaArticulos.length > 0 ? (
            // ARTÍCULOS REALES
            listaArticulos.map((a, i) => (
              <DetallesArticuloPreview key={i} a={a} />
            ))
          ) : (
            <p className="text-sm opacity-60">No hay artículos disponibles.</p>
          )}
        </AsciiReveal>
      </div>

      {/*
      <div className="flex flex-col items-start gap-5 p-10">
        <h3>Pruebas</h3>
        <SvgMorph />
        <MorphGooey />
      </div>
      */}
    </div>
  );
}

function ChildrenInit() {
  return (
    <div>
      <Menu />
    </div>
  );
}

function ChildrenEnd({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div className="relative w-full">
      <nav>
        <ul className="flex flex-col justify-between items-baseline gap-10 py-3">
          <div className="flex flex-col justify-between items-baseline gap-5 py-0">
            {list.map((li, i) => (
              <Link to={`/${li.ruta}`} key={i}>
                <li className="flex flex-row items-center gap-3">
                  {li.icon}
                  <p>{li.content}</p>
                </li>
              </Link>
            ))}
          </div>
          <Link to={"/settings"}>
            <li className="flex flex-row items-center gap-3">
              <p>Ajustes</p>
              <Settings />
            </li>
          </Link>
        </ul>
      </nav>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onCerrar();
        }}
        className="absolute top-0 right-0 p-2 rounded-full"
      >
        <X size={14} />
      </button>
    </div>
  );
}
