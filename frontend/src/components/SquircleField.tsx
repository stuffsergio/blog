import { Squircle } from "@squircle-js/react";
import type { ReactNode } from "react";

interface SquircleFieldProps {
  children: ReactNode;
  radius?: number;
  className?: string; // Para dimensiones externas (ej: "w-full", "size-full", "flex-1")
  innerClassName?: string; // Para padding y fondo interno (ej: "px-6 py-2 bg-(--gray-300)")
}

export function SquircleField({
  children,
  radius = 24,
  className = "w-full",
  innerClassName = "px-6 py-2 bg-(--gray-300)",
}: SquircleFieldProps) {
  return (
    <Squircle
      cornerRadius={radius}
      cornerSmoothing={1}
      className={`p-1 bg-transparent focus-within:bg-(--secondary-color) transition-colors duration-150 ${className}`}
    >
      <Squircle
        cornerRadius={Math.max(0, radius - 4)}
        cornerSmoothing={1}
        className="size-full p-px bg-(--gray-900) focus-within:bg-(--accent-color)/80 transition-colors duration-150"
      >
        <Squircle
          cornerRadius={Math.max(0, radius - 5)}
          cornerSmoothing={1}
          className={`size-full ${innerClassName}`}
        >
          {children}
        </Squircle>
      </Squircle>
    </Squircle>
  );
}
