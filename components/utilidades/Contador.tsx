"use client";
/* Número que sube de 0 hasta el valor cuando aparece en pantalla */
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function Contador({ hasta, sufijo }: { hasta: number; sufijo: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const [valor, setValor] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const inicio = performance.now();
    let raf = 0;
    const paso = (t: number) => {
      const p = Math.min((t - inicio) / 1600, 1);
      setValor(Math.round(hasta * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [visible, hasta]);

  return (
    <span ref={ref}>
      {valor}
      {sufijo}
    </span>
  );
}
