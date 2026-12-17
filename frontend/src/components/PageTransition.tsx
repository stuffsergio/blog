import { motion } from "motion/react";
import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function PageTransition({ children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 180 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -180 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
