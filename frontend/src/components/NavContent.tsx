import { Link } from "react-router-dom";
import { Menu, PlusShape, Settings, Home, X } from "../assets/svg/Icons";
import { Squircle } from "@squircle-js/react";

export function ChildrenInit() {
  return (
    <div>
      <Menu />
    </div>
  );
}

const list = [
  { icon: <Home size={18} />, content: "Home", ruta: "" },
  { icon: <PlusShape size={18} />, content: "Crear", ruta: "crear" },
  { icon: <Settings size={18} />, content: "Ajustes", ruta: "settings" },
];

export function ChildrenEnd({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div className="relative p-5">
      <nav>
        <ul className="grid grid-cols-2 gap-5">
          {list.map((li, i) => (
            <li key={i}>
              <Squircle
                cornerRadius={18}
                cornerSmoothing={1}
                className="w-full aspect-square bg-(--gray-600)/60"
              >
                <Link
                  to={`/${li.ruta}`}
                  key={i}
                  className="w-full h-full flex justify-center items-center"
                >
                  <span className="flex flex-row justify-center items-center bg-white/20 shadow-lg shadow-white rounded-full">
                    {li.icon}
                  </span>
                </Link>
              </Squircle>
            </li>
          ))}
        </ul>
      </nav>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onCerrar();
        }}
        className="absolute -top-1 -right-1 p-2 rounded-full"
      >
        <X size={14} />
      </button>
    </div>
  );
}
