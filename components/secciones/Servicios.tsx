"use client";
/* ============================================================
   SERVICIOS ("Qué hacemos") — tarjetas que se inclinan en 3D
   Los servicios se editan en datos/contenido.ts → SERVICIOS
   ============================================================ */
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICIOS } from "../datos/contenido";
import { enlaceWhatsApp } from "../datos/empresa";
import Aparecer from "../utilidades/Aparecer";
import TituloSeccion from "../utilidades/TituloSeccion";

function TarjetaServicio({ s, i }: { s: (typeof SERVICIOS)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const luz = useTransform(
    [gx, gy],
    ([a, b]: number[]) => `radial-gradient(320px circle at ${a}% ${b}%, ${s.brillo}, transparent 65%)`,
  );

  const alMover = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const alSalir = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <Aparecer retraso={(i % 3) * 0.08} className={`h-full ${s.destacado ? "lg:col-span-2" : ""}`}>
      <div style={{ perspective: 900 }} className="h-full">
        <motion.div
          ref={ref}
          onMouseMove={alMover}
          onMouseLeave={alSalir}
          whileTap={{ scale: 0.98 }}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className={`relative group h-full p-6 md:p-7 rounded-3xl border overflow-hidden transition-shadow ${
            s.destacado
              ? "bg-gradient-to-br from-[#011B54] to-[#0B3A8C] text-white border-[#25B6B9]/40 shadow-[0_20px_50px_-16px_rgba(1,27,84,0.6)]"
              : "bg-white border-[#D6E2F3] shadow-[0_10px_30px_-12px_rgba(1,27,84,0.18)] hover:shadow-[0_24px_50px_-16px_rgba(1,27,84,0.35)]"
          }`}
        >
          <motion.div style={{ background: luz }} className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div
            className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${s.degradado} opacity-15 group-hover:opacity-40 group-hover:scale-150 transition-all duration-500`}
          />

          <div className="relative flex flex-col h-full" style={{ transform: "translateZ(36px)" }}>
            <motion.div
              whileHover={{ rotate: 12, scale: 1.12 }}
              className={`w-[52px] h-[52px] rounded-2xl bg-gradient-to-br ${s.degradado} flex items-center justify-center mb-4 shadow-lg`}
            >
              <s.icono className="text-white" size={24} />
            </motion.div>
            <h3 className={`font-bold mb-2 ${s.destacado ? "ada-titulo text-3xl md:text-4xl" : "text-lg text-[#011B54]"}`}>
              {s.titulo}
            </h3>
            <p className={`text-sm leading-relaxed mb-4 max-w-lg ${s.destacado ? "text-[#C4D3EE]" : "text-[#44567F]"}`}>
              {s.descripcion}
            </p>
            <a
              href={enlaceWhatsApp(`Hola ADAGESTIONA, quisiera información sobre: ${s.titulo}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-auto inline-flex items-center gap-1.5 text-sm font-bold group-hover:gap-3 transition-all ${
                s.destacado ? "text-[#5FD3CF]" : "text-[#137F84]"
              }`}
            >
              Consultar <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </Aparecer>
  );
}

export default function Servicios() {
  return (
    <section id="servicios" className="px-3 md:px-6">
      <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-gradient-to-b from-[#F1F6FC] to-[#E2ECF8] text-[#011B54] py-14 md:py-20 px-4">
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#25B6B9]/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#1E6FD9]/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto">
          <TituloSeccion
            fondoClaro
            etiqueta="Qué hacemos"
            titulo="Nuestros"
            resaltado="servicios"
            texto="Soluciones integrales para agilizar tus operaciones de comercio exterior."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {SERVICIOS.map((s, i) => (
              <TarjetaServicio key={s.titulo} s={s} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
