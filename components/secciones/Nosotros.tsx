"use client";
/* ============================================================
   NOSOTROS (¿Quiénes somos? + Misión / Visión / Valores)
   Se quitó el bloque de la Gerente General por pedido de la jefa.
   ============================================================ */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Globe2 } from "lucide-react";
import { PESTANAS_NOSOTROS } from "../datos/contenido";
import { IMAGENES, LEMA, LOGO, NOMBRE_EMPRESA, SUBTITULO } from "../datos/empresa";
import Aparecer from "../utilidades/Aparecer";

export default function Nosotros() {
  const [pestana, setPestana] = useState(0);
  const P = PESTANAS_NOSOTROS[pestana];

  return (
    <section id="nosotros" className="relative py-14 md:py-20 overflow-hidden">
      <div className="absolute -left-32 top-10 w-80 h-80 rounded-full bg-[#1E6FD9]/15 blur-3xl" />
      <div className="container mx-auto px-4 max-w-7xl relative">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* foto del pasillo de contenedores, inclinada en 3D */}
          <Aparecer className="relative">
            <div style={{ perspective: 1200 }}>
              <motion.div
                initial={{ rotateY: 18, rotateX: 6 }}
                whileInView={{ rotateY: 8, rotateX: 2 }}
                whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 60, damping: 16 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative"
              >
                <div className="absolute -inset-3 bg-gradient-to-tr from-[#25B6B9] via-[#1E6FD9] to-[#011B54] rounded-[2rem] blur-2xl opacity-40" />
                <div className="relative rounded-3xl overflow-hidden border border-[#25B6B9]/30 bg-[#04154A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={IMAGENES.pasillo}
                    alt="Pasillo de contenedores en el puerto"
                    loading="lazy"
                    className="w-full h-[320px] sm:h-[420px] md:h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000C2E]/90 via-[#011B54]/10 to-[#011B54]/20" />
                </div>
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  style={{ z: 60 }}
                  className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#011B54]/85 border border-[#25B6B9]/40 backdrop-blur-md flex items-center gap-3"
                >
                  <ShieldCheck className="text-[#25B6B9] shrink-0" />
                  <p className="ada-titulo text-lg">{LEMA}.</p>
                </motion.div>
                <motion.div
                  animate={{ rotate: [0, 8, 0], y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                  className="absolute -top-4 -right-2 md:-right-5 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center shadow-xl"
                >
                  <Globe2 className="text-white" size={30} />
                </motion.div>
              </motion.div>
            </div>
          </Aparecer>

          <div>
            <Aparecer>
              <h2 className="ada-titulo text-5xl sm:text-6xl mb-4">
                ¿Quiénes{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25B6B9] to-[#4FB3E8]">somos?</span>
              </h2>
              <p className="text-[#B5C5E6] mb-6 md:text-lg">
                En <strong className="text-white">{NOMBRE_EMPRESA}</strong> acompañamos a personas y empresas en
                sus operaciones de comercio exterior. Elaboramos declaraciones de mercancías de importación y
                brindamos gestión aduanera de acuerdo con las características de cada operación.
              </p>
            </Aparecer>

            {/* pestañas Misión / Visión / Valores */}
            <Aparecer retraso={0.1}>
              <div className="flex gap-2 p-1.5 rounded-2xl bg-[#011B54]/60 border border-[#25B6B9]/15 mb-3">
                {PESTANAS_NOSOTROS.map((t, k) => (
                  <button
                    key={t.id}
                    onClick={() => setPestana(k)}
                    className={`relative flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      pestana === k ? "text-white" : "text-[#A8BCE0] hover:text-white"
                    }`}
                  >
                    {pestana === k && (
                      <motion.span
                        layoutId="pastilla-nosotros"
                        className={`absolute inset-0 rounded-xl bg-gradient-to-r ${t.degradado}`}
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <t.icono size={16} className="relative" />
                    <span className="relative">{t.titulo}</span>
                  </button>
                ))}
              </div>
              <div className="relative rounded-2xl bg-[#011B54]/50 border border-[#25B6B9]/15 p-5 min-h-[150px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={P.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-[#D5E0F3] mb-4">{P.texto}</p>
                    <div className="flex flex-wrap gap-2">
                      {P.etiquetas.map((e, k) => (
                        <motion.span
                          key={e}
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 + k * 0.08 }}
                          className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${P.degradado}`}
                        >
                          {e}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Aparecer>

            {/* sello de la empresa (en lugar del bloque de gerente) */}
            <Aparecer retraso={0.2}>
              <div className="mt-5 inline-flex items-center gap-4 bg-gradient-to-r from-[#25B6B9]/20 via-[#1E6FD9]/10 to-transparent border border-[#25B6B9]/25 p-3 pr-7 rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO} alt="" className="w-14 h-14 rounded-xl object-cover" />
                <div>
                  <p className="font-bold">{NOMBRE_EMPRESA}</p>
                  <p className="text-[#5FD3CF] text-sm">{SUBTITULO}</p>
                </div>
              </div>
            </Aparecer>
          </div>
        </div>
      </div>
    </section>
  );
}
