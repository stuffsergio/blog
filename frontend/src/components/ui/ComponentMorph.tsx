import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ComponentMorphProps {
  anchoInicial?: number;
  altoInicial?: number;
  anchoFinal?: number;
  altoFinal?: number;
  borderInicial?: number;
  borderFinal?: number;
  children?: ReactNode;
  childrenInicial: ReactNode;
  childrenFinal: (cerar: () => void) => ReactNode;
}

export function ComponentMorph({
  anchoInicial = 320,
  altoInicial = 230,
  anchoFinal = 170,
  altoFinal = 48,
  borderInicial = 20,
  borderFinal = 22,
  childrenInicial,
  childrenFinal,
}: ComponentMorphProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className={`fixed bottom-14 left-1/2 -translate-x-1/2 `}>
      <motion.div
        onPointerDown={() => !isOpen && setIsOpen(true)}
        initial={false}
        animate={{
          width: isOpen ? anchoInicial : anchoFinal,
          height: isOpen ? altoInicial : altoFinal,
          borderRadius: isOpen ? borderFinal : borderInicial,
        }}
        transition={{
          duration: 0.22,
          ease: [0.16, 1, 0.3, 1], // Arranque explosivo inmediato
        }}
        style={{
          willChange: "width, height",
          cursor: isOpen ? "default" : "pointer",
        }}
        className="bg-(--shade-900) text-(--gray-300) shadow-xl inset-shadow-sm inset-shadow-white/60 overflow-hidden"
      >
        <div className="p-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {!isOpen ? (
              <motion.div
                key="init"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="h-6 flex items-center justify-center font-medium whitespace-nowrap"
              >
                {" "}
                {childrenInicial}
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="p-3"
              >
                {childrenFinal(() => setIsOpen(false))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
