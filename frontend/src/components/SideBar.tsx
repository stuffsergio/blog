import { useEffect, useState } from "react";
import { Squircle } from "@squircle-js/react";
import { Search, X } from "../assets/svg/Icons";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "react-router-dom";

type HijoProps = {
  onBuscar: (busqueda: string) => void;
  limpiar: () => void;
};

export function SideBar({ onBuscar, limpiar }: HijoProps) {
  const [inputActive, setInputActive] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const queryUrl = searchParams.get("q") ?? "";
  const [busqueda, setBusqueda] = useState(queryUrl);

  useEffect(() => {
    onBuscar(busqueda);
  }, [busqueda, onBuscar]);

  const actualizarBusqueda = (nuevoValor: string) => {
    setBusqueda(nuevoValor);
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (nuevoValor.trim() !== "") {
          next.set("q", nuevoValor);
        } else {
          next.delete("q");
        }
        return next;
      },
      { replace: true }, // replace: true evita llenar el historial con cada letra
    );
  };

  return (
    <div className="flex flex-col items-baseline gap-4">
      <h3 className="text-base md:text-xl lg:text-2xl font-bold">Buscador</h3>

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
            onChange={(e) => actualizarBusqueda(e.target.value)}
            className="px-0 md:text-sm lg:text-base focus:outline-none"
          />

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
                    actualizarBusqueda(""); // Ahora también limpia URL y padre
                    limpiar();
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
