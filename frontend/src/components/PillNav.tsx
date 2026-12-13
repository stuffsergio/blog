import {
  createContext,
  useContext,
  useState,
  useId,
  type ReactNode,
} from "react";
import { motion } from "motion/react";

interface PillNavContextType {
  activeValue: string | null;
  hoveredValue: string | null;
  setHoveredValue: (val: string | null) => void;
  onSelect: (val: string) => void;
  layoutId: string;
}

const PillNavContext = createContext<PillNavContextType | null>(null);

interface PillNavProps {
  children: ReactNode;
  defaultValue?: string; // Para selección inicial automática
  value?: string; // Por si quieres controlarlo desde fuera
  onValueChange?: (val: string) => void;
  className?: string;
}

export function PillNav({
  children,
  defaultValue = "borrador",
  value,
  onValueChange,
  className = "",
}: PillNavProps) {
  const [internalActive, setInternalActive] = useState<string | null>(
    defaultValue,
  );
  const [hoveredValue, setHoveredValue] = useState<string | null>(null);
  const layoutId = useId();

  // Usa el valor controlado si se pasa, si no, el estado interno
  const activeValue = value !== undefined ? value : internalActive;

  const handleSelect = (val: string) => {
    if (value === undefined) {
      setInternalActive(val);
    }
    onValueChange?.(val);
  };

  return (
    <PillNavContext.Provider
      value={{
        activeValue,
        hoveredValue,
        setHoveredValue,
        onSelect: handleSelect,
        layoutId,
      }}
    >
      <nav
        onMouseLeave={() => setHoveredValue(null)}
        className={`flex flex-row justify-around items-center px-1 py-1 text-sm border border-(--gray-900) rounded-full ${className}`}
      >
        {children}
      </nav>
    </PillNavContext.Provider>
  );
}

interface PillNavItemProps {
  value: string; // Identificador único de esta opción
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

function PillNavItem({
  value,
  children,
  onClick,
  className = "",
}: PillNavItemProps) {
  const context = useContext(PillNavContext);
  if (!context) {
    throw new Error("PillNav.Item debe usarse dentro de un componente PillNav");
  }

  const { activeValue, hoveredValue, setHoveredValue, onSelect, layoutId } =
    context;

  // La pill se muestra aquí si tiene hover, O si no hay ningún hover activo y este es el seleccionado
  const isPillVisible =
    hoveredValue !== null ? hoveredValue === value : activeValue === value;

  const isSelected = activeValue === value;

  return (
    <button
      type="button"
      onClick={() => {
        onSelect(value);
        onClick?.();
      }}
      onMouseEnter={() => setHoveredValue(value)}
      className={`relative px-10 py-2 text-sm font-medium transition-colors focus:outline-none ${
        isSelected ? "text-(--shade-800)" : "text-(--shade-800)"
      } ${className}`}
    >
      {isPillVisible && (
        <motion.div
          layoutId={layoutId}
          transition={{
            type: "spring",
            stiffness: 450,
            damping: 35,
          }}
          className="absolute inset-0 rounded-full bg-(--secondary-color) border border-(--accent-color) shadow-(--accent-color)"
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

PillNav.Item = PillNavItem;
