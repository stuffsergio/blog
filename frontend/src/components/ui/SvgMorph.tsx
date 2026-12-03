import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { interpolate } from "flubber";

// MORPHING DE FORMAS E ICONOS SVG (con flubber)
const paths = [
  "M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z", // Estrella
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z", // Corazón
];

export function SvgMorph() {
  const [index, setIndex] = useState(0);
  const progress = useMotionValue(0);

  // Interpola suavemente entre ambos trazados SVG
  const d = useTransform(progress, [0, 1], paths, {
    mixer: (a, b) => interpolate(a, b, { maxSegmentLength: 0.1 }),
    // mixer: mezcla los valores de dos elementos (en este caso, 2 svgs)
    // intepolate: recibe por parámetros (x, y, options)
    // x = elemento de inicio
    // y = elemento final
    // options = maxSegmentLength || string || single <-- no obligatorios
  });

  useEffect(() => {
    const controls = animate(progress, index, {
      duration: 1,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [index, progress]);

  return (
    <button
      onClick={() => setIndex(index === 0 ? 1 : 0)}
      className="p-4 rounded-2xl bg-neutral-900 hover:bg-neutral-800 transition-all"
    >
      <svg viewBox="0 0 24 24" className="w-12 h-12 fill-rose-500">
        <motion.path d={d} />
      </svg>
    </button>
  );
}

// MORPHING LIQUIDO O GOOEY (solo tailwindcss + svg)
export function MorphGooey() {
  return (
    <div className="relative flex items-center justify-center p-10 bg-white filter contrast-[20]">
      <motion.div
        animate={{ x: [-30, 30, -30] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="w-12 h-12 bg-black rounded-full blur-[6px]"
      />
      <div className="w-16 h-16 bg-black rounded-full blur-[6px]" />
    </div>
  );
}
