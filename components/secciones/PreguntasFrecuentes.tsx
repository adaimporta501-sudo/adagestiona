"use client";
/* ============================================================
   PREGUNTAS FRECUENTES (se abren y cierran al tocarlas)
   Las preguntas se editan en datos/contenido.ts → PREGUNTAS
   ============================================================ */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { PREGUNTAS } from "../datos/contenido";
import Aparecer from "../utilidades/Aparecer";
import TituloSeccion from "../utilidades/TituloSeccion";

export default function PreguntasFrecuentes() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="preguntas" className="pb-14 md:pb-20 container mx-auto px-4 max-w-3xl">
      <TituloSeccion etiqueta="Resolvemos tus dudas" titulo="Preguntas" resaltado="frecuentes" />
      <div className="space-y-3">
        {PREGUNTAS.map((p, k) => {
          const estaAbierta = abierta === k;
          return (
            <Aparecer key={p.pregunta} retraso={k * 0.06}>
              <div
                className={`rounded-2xl border transition-colors ${
                  estaAbierta
                    ? "bg-[#011B54]/80 border-[#25B6B9]/50"
                    : "bg-white/[0.04] border-white/10 hover:border-[#25B6B9]/30"
                }`}
              >
                <button
                  onClick={() => setAbierta(estaAbierta ? null : k)}
                  className="w-full flex items-center justify-between gap-4 text-left p-4 md:p-5"
                >
                  <span className="font-semibold text-sm md:text-base">{p.pregunta}</span>
                  <motion.span
                    animate={{ rotate: estaAbierta ? 180 : 0 }}
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                      estaAbierta ? "bg-[#25B6B9] text-[#011B54]" : "bg-white/10"
                    }`}
                  >
                    {estaAbierta ? <Minus size={16} /> : <Plus size={16} />}
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {estaAbierta && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 md:px-5 pb-5 text-sm text-[#A8BCE0] leading-relaxed">{p.respuesta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Aparecer>
          );
        })}
      </div>
    </section>
  );
}
