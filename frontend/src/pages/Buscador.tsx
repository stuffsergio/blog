import { useEffect, useState } from "react";
import { type Articulo } from "../modelos/Articulo";
import { obtenerTodosArticulos } from "../api/articles";
// import { MorphGooey, SvgMorph } from "../components/ui/SvgMorph";
import { ComponentMorph } from "../components/ui/ComponentMorph";
import { Squircle } from "@squircle-js/react";
import { formatearFechaArticulo } from "../utils/formatearFecha";
import {
  Home,
  Menu,
  PlusShape,
  Settings,
  X,
  Search,
} from "../assets/svg/Icons";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const estadosEstilo = {
  borrador: "bg-(--gray-600) border-(--shade-900) text-(--shade-900)",
  revision: "bg-(--gray-600) border-(--shade-900) text-(--shade-900)",
  publicar: "bg-(--accent-color) border-(--secondary-color) text-(--shade-900)",
  archivar:
    "bg-(--secondary-color) border-(--accent-color) text-(--shade-color)",
};

const list = [
  { icon: <Home />, content: "Home", ruta: "buscar" },
  { icon: <PlusShape />, content: "Crear", ruta: "" },
  // { icon: <Settings />, content: "Perfil", ruta: "perfil" },
];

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
    <div className="relative flex flex-row py-20 px-20">
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <SideBar />

        <ComponentMorph
          fullWidth
          childrenInicial={<ChildrenInit />}
          childrenFinal={(cerrar) => <ChildrenEnd onCerrar={cerrar} />}
        />
      </div>

      <div className="flex-3 flex flex-col items-start gap-10 py-20">
        {listaArticulos.map((a) => (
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
                <p className="text-sm line-clamp-1">{a.resumen}</p>
              </div>
              <Squircle
                cornerRadius={14}
                cornerSmoothing={1}
                className="flex flex-row items-baseline justify-center gap-4 bg-(--shade-900) p-1 rounded-full"
              >
                <Squircle cornerRadius={10} cornerSmoothing={1}>
                  <p
                    id="mono"
                    className={`px-2 pt-1.5 pb-1 text-xs tracking-tight border-none inset-shadow-xs inset-shadow-white/60
                    ${estadosEstilo[a.estado]}
                    `}
                  >
                    {a.estado}
                  </p>
                </Squircle>

                <time
                  dateTime={a.created_at}
                  id="mono"
                  className="text-xs text-(--gray-600) pr-2"
                >
                  {formatearFechaArticulo(a.created_at)}
                </time>
              </Squircle>
            </div>
          </Squircle>
        ))}
      </div>

      {/*<div className="flex flex-col items-start gap-5 p-10">
        <h3>Pruebas</h3>
        <SvgMorph />
        <MorphGooey />
      </div>*/}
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

function SideBar() {
  const [inputActive, setInputActive] = useState(false);
  const [busqueda, setBusqueda] = useState("");

  return (
    <div className="flex flex-col items-baseline gap-4">
      <h3 className="text-2xl font-bold">Buscador</h3>

      <div className="pt-4 pl-6">
        <Squircle
          cornerRadius={16}
          cornerSmoothing={1}
          className="flex flex-row justify-between items-center gap-2 px-3 py-2 bg-(--gray-600) rounded-full"
        >
          <label htmlFor="search">
            <Search size={18} />
          </label>
          <input
            type="search"
            name="search"
            id="search"
            autoComplete="off"
            onFocus={() => setInputActive(true)}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="px-0 text-sm focus:outline-none"
          />
          {/* onFocus: evento que se dispara si el usuario hace click dentro del input / llega a él mediante tabs */}
          {/* onBlur: evento que se dispara si el usuario hace click fuera el input / sale de él */}
          <div className="flex justify-end text-xs w-8 mr-2">
            <AnimatePresence>
              {inputActive && busqueda.length > 0 ? (
                <motion.button
                  type="button"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setBusqueda("");
                    console.log("Borrando...");
                  }}
                >
                  <X size={10} />
                </motion.button>
              ) : (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                >
                  <p className="opacity-60">Ctrl K</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Squircle>
      </div>
    </div>
  );
}
