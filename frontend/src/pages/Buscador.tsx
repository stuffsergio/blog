import { useCallback, useEffect, useMemo, useState } from "react";
import { type Articulo } from "../modelos/Articulo";
import { obtenerTodosArticulos } from "../api/articles";
import { ComponentMorph } from "../components/ui/ComponentMorph";
import { Esqueleto } from "../components/ui/Esqueleto";
import { SideBar } from "../components/SideBar";
import { DetallesArticuloPreview } from "../components/DetallesArticuloPreview";
import { ChildrenInit, ChildrenEnd } from "../components/NavContent";
import { AsciiReveal } from "ascii-reveal";
import { useDebounce } from "../utils/debounce";
import { useRecentCache } from "../utils/CacheLogic";
import { Link } from "react-router-dom";

export default function Buscador() {
  const { guardarUltimos } = useRecentCache<Articulo>("recientes", 3);
  const [listaArticulos, setListaArticulos] = useState<Articulo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Lógica de filtrado por búsqueda
  const [busquedaRecibida, setBusquedaRecibida] = useState<string>("");
  const busquedaDebounced = useDebounce(busquedaRecibida, 300);

  const manejarBusqueda = useCallback((query: string) => {
    setBusquedaRecibida(query);
  }, []);

  const filtrados = useMemo(() => {
    return listaArticulos.filter((a) =>
      a.titulo.toLowerCase().includes(busquedaDebounced.toLowerCase()),
    );
  }, [listaArticulos, busquedaDebounced]);

  useEffect(() => {
    let activo = true;
    const cargarDatos = async () => {
      try {
        const data: Articulo[] = await obtenerTodosArticulos();
        if (activo && data) {
          setListaArticulos(data ?? []);
          guardarUltimos(data);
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
  }, [guardarUltimos]);

  return (
    <div className="relative grid grid-cols-4 gap-8 py-20 px-5 sm:px-10 md:px-20">
      <div className="h-[80dvh] min-w-0 flex flex-col justify-between">
        <SideBar
          onBuscar={manejarBusqueda}
          limpiar={() => setBusquedaRecibida("")}
        />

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
          ) : filtrados.length > 0 ? (
            filtrados.map((a) => (
              <Link to={`/detalles/${a.id}`} key={a.id}>
                <DetallesArticuloPreview key={a.id} a={a} />
              </Link>
            ))
          ) : (
            <p className="text-sm opacity-60">No hay artículos disponibles.</p>
          )}
        </AsciiReveal>
      </div>
    </div>
  );
}
