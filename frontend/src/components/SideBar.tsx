import { useState } from "react";
import { Squircle } from "@squircle-js/react";
import { Search, X } from "../assets/svg/Icons";
import { AnimatePresence, motion } from "motion/react";

export function SideBar() {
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
