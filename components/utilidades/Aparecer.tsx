"use client";
/* Envuelve cualquier cosa para que aparezca suavemente al hacer scroll */
import { motion, useReducedMotion } from "framer-motion";

export default function Aparecer({
  children,
  retraso = 0,
  className = "",
}: {
  children: React.ReactNode;
  retraso?: number;
  className?: string;
}) {
  const reducir = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      initial={reducir ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay: retraso,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
