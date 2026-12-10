"use client";
/* ============================================================
   PROCESO (4 pasos animados que avanzan solos o al tocarlos)
   ============================================================ */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Plane, Ship, Truck } from "lucide-react";
import { PASOS } from "../datos/contenido";
import Aparecer from "../utilidades/Aparecer";
import TituloSeccion from "../utilidades/TituloSeccion";

const DURACION = 4.5; // segundos por paso

function PasosInteractivos() {
  const [i, setI] = useState(0);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const t = setTimeout(() => setI((p) => (p + 1) % PASOS.length), DURACION * 1000);
    return () => clearTimeout(t);
  }, [i, pausado]);

  const paso = PASOS[i];
  const Vehiculo = i < 2 ? Plane : i < 3 ? Truck : Ship;

  return (
    <div onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}>
      {/* ruta animada */}
      <div className="relative mx-4 md:mx-10 mb-8 h-14">
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 rounded-full bg-white/10" />
        <motion.div
          className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#25B6B9] via-[#4FB3E8] to-[#1E6FD9] shadow-[0_0_14px_#25B6B9]"
          animate={{ width: `${(i / (PASOS.length - 1)) * 100}%` }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
        />
        {PASOS.map((s, k) => (
          <button
            key={s.titulo}
            onClick={() => setI(k)}
            aria-label={s.titulo}
            style={{ left: `${(k / (PASOS.length - 1)) * 100}%` }}
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
              k <= i ? "bg-[#25B6B9] border-[#25B6B9] text-[#011B54]" : "bg-[#04154A] border-white/20 text-white/60"
            }`}
          >
            {k < i ? <CheckCircle2 size={18} /> : k + 1}
          </button>
        ))}
        <motion.div
          className="absolute top-0 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#011B54] flex items-center justify-center shadow-xl pointer-events-none"
          animate={{ left: `${(i / (PASOS.length - 1)) * 100}%`, y: [-6, -14, -6] }}
          transition={{ left: { type: "spring", stiffness: 70, damping: 18 }, y: { duration: 1.4, repeat: Infinity } }}
        >
          <Vehiculo size={18} />
        </motion.div>
      </div>

      {/* pestañas */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-3 mb-4">
        {PASOS.map((s, k) => {
          const activo = k === i;
          return (
            <button
              key={s.titulo}
              onClick={() => setI(k)}
              className={`relative text-left rounded-2xl p-3 md:p-4 border overflow-hidden transition-all ${
                activo
                  ? "bg-[#25B6B9]/15 border-[#25B6B9]/50 scale-[1.02]"
                  : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br ${s.degradado} flex items-center justify-center ${
                    activo ? "" : "opacity-60"
                  }`}
                >
                  <s.icono size={18} className="text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-widest text-[#5FD3CF]">PASO {k + 1}</p>
                  <p className="text-xs md:text-sm font-semibold leading-tight">{s.titulo}</p>
                </div>
              </div>
              {activo && (
                <motion.span
                  key={`${i}-${pausado}`}
                  initial={{ width: "0%" }}
                  animate={{ width: pausado ? "0%" : "100%" }}
                  transition={{ duration: pausado ? 0 : DURACION, ease: "linear" }}
                  className={`absolute bottom-0 left-0 h-[3px] bg-gradient-to-r ${s.degradado}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* detalle del paso */}
      <div className="relative rounded-3xl bg-[#011B54]/60 border border-[#25B6B9]/20 backdrop-blur-md p-5 md:p-8 overflow-hidden min-h-[210px]">
        <div className={`absolute -right-16 -top-16 w-56 h-56 rounded-full bg-gradient-to-br ${paso.degradado} opacity-25 blur-3xl`} />
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="relative grid md:grid-cols-[auto_1fr_auto] gap-5 md:gap-8 items-center"
          >
            <motion.div
              animate={{ rotate: [0, -6, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-gradient-to-br ${paso.degradado} flex items-center justify-center shadow-2xl`}
            >
              <paso.icono className="text-white" size={40} />
            </motion.div>
            <div>
              <p className="text-[#5FD3CF] text-xs font-bold tracking-widest mb-1">
                PASO {i + 1} DE {PASOS.length}
              </p>
              <h3 className="ada-titulo text-3xl md:text-4xl mb-2">{paso.titulo}</h3>
              <p className="text-[#A8BCE0] text-sm md:text-base">{paso.descripcion}</p>
            </div>
            <ul className="space-y-2">
              {paso.lista.map((c, k) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + k * 0.1 }}
                  className="flex items-center gap-2 text-sm bg-white/5 border border-white/10 rounded-xl px-3 py-2"
                >
                  <CheckCircle2 size={16} className="text-[#25B6B9] shrink-0" /> {c}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Proceso() {
  return (
    <section id="proceso" className="relative py-14 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#000C2E] via-[#011B54] to-[#000C2E]" />
      <div className="absolute inset-0 ada-cuadricula opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#25B6B9]/15 blur-3xl rounded-full" />
      <div className="container mx-auto px-4 max-w-5xl relative">
        <TituloSeccion
          etiqueta="Cómo trabajamos"
          titulo="Así es nuestro"
          resaltado="proceso"
          texto="Toca cada paso para ver qué hacemos en cada etapa."
        />
        <Aparecer>
          <PasosInteractivos />
        </Aparecer>
      </div>
    </section>
  );
}
