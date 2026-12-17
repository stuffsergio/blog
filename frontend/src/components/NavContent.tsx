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
  { icon: <Home />, content: "Home", ruta: "buscar" },
  { icon: <PlusShape />, content: "Crear", ruta: "" },
];

export function ChildrenEnd({ onCerrar }: { onCerrar: () => void }) {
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
