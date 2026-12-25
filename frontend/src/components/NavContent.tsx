import { Link } from "react-router-dom";
import { Menu, PlusShape, Settings, Home, X } from "../assets/svg/Icons";

export function ChildrenInit() {
  return (
    <div>
      <Menu />
    </div>
  );
}

const list = [
  {
    icon: <Home size={26} />,
    content: "Home",
    ruta: "",
  },
  { icon: <PlusShape size={26} />, content: "Crear", ruta: "crear" },
  { icon: <Settings size={26} />, content: "Ajustes", ruta: "settings" },
];

export function ChildrenEnd({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div className="relative p-5">
      <nav>
        <ul className="grid grid-cols-2 gap-2 sm:gap-6">
          {list.map((li, i) => (
            <Link
              key={i}
              to={`/${li.ruta}`}
              className="aspect-square size-full flex flex-row items-center justify-center bg-(--gray-600) rounded-full"
            >
              <li className="inset-0 flex justify-center items-center text-(--shade-900)">
                {li.icon}
              </li>
            </Link>
          ))}
        </ul>
      </nav>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onCerrar();
        }}
        className="absolute bottom-5 right-5 p-2 bg-(--gray-600) rounded-full"
      >
        <X size={26} className="text-(--shade-900)" />
      </button>
    </div>
  );
}
