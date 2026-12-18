import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ComponentMorphProps {
  anchoInicial?: number;
  altoInicial?: number;
  anchoFinal?: number;
  altoFinal?: number;
  fullWidth?: boolean;
  borderInicial?: number;
  borderFinal?: number;
  children?: ReactNode;
  childrenInicial: ReactNode;
  childrenFinal: (cerrar: () => void) => ReactNode;
}

export function ComponentMorph({
  anchoFinal,
  altoFinal,
  anchoInicial,
  altoInicial,
  fullWidth = false,
  borderInicial = 20,
  borderFinal = 22,
  childrenInicial,
  childrenFinal,
}: ComponentMorphProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  // medidas para el resize del contenedo usando números únicamente
  const [medidas, setMedidas] = useState({
    wInit: anchoInicial ?? 50,
    hInit: altoInicial ?? 48,
    wEnd: anchoFinal ?? 200,
    hEnd: altoFinal ?? 210,
  });

  const wrapperRef = useRef<HTMLDivElement>(null);
  const initMeasureRef = useRef<HTMLDivElement>(null);
  const endMeasureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calcular = () => {
      const rectWrapper = wrapperRef.current?.getBoundingClientRect();

      if (!rectWrapper || !initMeasureRef.current || !endMeasureRef.current) {
        return;
      }

      // Medidas del estado inicial
      const rectInit = initMeasureRef.current.getBoundingClientRect();

      const wInit = anchoInicial ?? Math.ceil(rectInit.width + 24);
      const hInit = altoInicial ?? Math.ceil(rectInit.height + 24);

      // Ancho final del contenedor
      const wEnd = fullWidth
        ? Math.floor(rectWrapper.width)
        : (anchoFinal ?? Math.ceil(endMeasureRef.current.scrollWidth + 24));

      // El contenido interior tiene 12px de padding a cada lado
      const contentWidth = Math.max(0, wEnd - 24);

      // Damos al medidor el mismo ancho que tendrá el contenido real
      endMeasureRef.current.style.width = `${contentWidth}px`;

      // Medimos la altura real del contenido
      const hContent = endMeasureRef.current.scrollHeight;

      const hEnd = altoFinal ?? Math.ceil(hContent + 24);

      setMedidas({ wInit, hInit, wEnd, hEnd });
    };

    calcular();

    const observer = new ResizeObserver(calcular);

    if (wrapperRef.current) observer.observe(wrapperRef.current);
    if (endMeasureRef.current) observer.observe(endMeasureRef.current);

    return () => observer.disconnect();
  }, [
    anchoInicial,
    altoInicial,
    anchoFinal,
    altoFinal,
    fullWidth,
    childrenInicial,
  ]);

  return (
    <div className={`pl-6`}>
      {/* en las className de arriba ☝ - es donde se regular el ancho del elemento */}
      {/* Guía invisible que mide el ancho de la columna sin verse afectada por la animación */}
      <div ref={wrapperRef} className="w-full h-0 pointer-events-none" />
      {/* Medidores invisibles */}
      <div
        aria-hidden
        className="fixed invisible pointer-events-none opacity-0 -z-50"
      >
        <div
          ref={initMeasureRef}
          className="w-fit h-fit flex items-center justify-center"
        >
          {childrenInicial}
        </div>
        <div ref={endMeasureRef} className="w-full h-full p-3">
          {childrenFinal(() => {})}
        </div>
      </div>

      {/* empieza aquí */}
      <motion.div
        onPointerDown={() => !isOpen && setIsOpen(true)}
        initial={false}
        animate={{
          width: isOpen ? medidas.wEnd : medidas.wInit,
          height: isOpen ? medidas.hEnd : medidas.hInit,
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
        className="bg-(--shade-900) text-(--gray-300) shadow-xl inset-shadow-sm inset-shadow-white/50 overflow-hidden"
      >
        <div className="">
          <AnimatePresence mode="popLayout" initial={false}>
            {!isOpen ? (
              <motion.div
                key="init"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="flex items-center justify-center p-3"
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
                className="p-4"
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
