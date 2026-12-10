"use client";
/* Barra turquesa de progreso arriba + luz que sigue al mouse */
import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

export default function EfectosFondo() {
  const { scrollYProgress } = useScroll();
  const progreso = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const luz = useTransform(
    [mx, my],
    ([a, b]: number[]) =>
      `radial-gradient(520px circle at ${a}px ${b}px, rgba(37,182,185,0.10), transparent 60%)`,
  );

  useEffect(() => {
    const mover = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", mover);
    return () => window.removeEventListener("mousemove", mover);
  }, [mx, my]);

  return (
    <>
      <motion.div
        style={{ scaleX: progreso }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-[#25B6B9] via-[#4FB3E8] to-[#1E6FD9] z-[60]"
      />
      <motion.div style={{ background: luz }} className="pointer-events-none fixed inset-0 z-[5] hidden md:block" />
    </>
  );
}
