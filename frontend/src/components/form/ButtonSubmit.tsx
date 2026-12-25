import { Squircle } from "@squircle-js/react";
import { AnimatePresence, motion } from "motion/react";

interface ButtonSubmitProps {
  preparado: boolean;
  labelActual: string;
}

export default function ButtonSubmit({
  preparado,
  labelActual,
}: ButtonSubmitProps) {
  return (
    <Squircle
      cornerRadius={20}
      cornerSmoothing={1}
      className="w-full border border-(--gray-900)"
    >
      <button
        type="submit"
        disabled={preparado}
        className="
                w-full text-2xl font-bold py-3 
                disabled:cursor-not-allowed disabled:opacity-40"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={labelActual}
            initial={{ y: -25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 25, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 35,
              mass: 0.8,
            }}
            className="inline-block"
          >
            {labelActual}
            {/*{form.estado === "borrador" || form.estado === "revision"
                    ? "Guardar"
                    : form.estado === "publicar"
                      ? "Publicar"
                      : "Archivar"}*/}
          </motion.span>
        </AnimatePresence>
      </button>
    </Squircle>
  );
}
