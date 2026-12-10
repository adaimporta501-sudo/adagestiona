"use client";
/* ============================================================
   PUERTO GIGANTE (efecto 3D al hacer scroll)
   Video de fondo como protagonista + texto superior
   y cifras compactas abajo para no tapar la escena.
   ============================================================ */
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { CIFRAS } from "../datos/contenido";
import { IMAGENES } from "../datos/empresa";
import Contador from "../utilidades/Contador";

const POSTER_PATIO =
  (IMAGENES as Record<string, string | undefined>).patioGigante ??
  "/images/barco-contenedores.jpg";

/* Solo hay 1 oficina en Bolivia: se corrige aquí sin importar
   lo que diga contenido.ts (número 1, sin "+" y en singular). */
const CIFRAS_AJUSTADAS = CIFRAS.map((c) =>
  /oficina/i.test(c.texto)
    ? {
        ...c,
        numero: 1,
        sufijo: "",
        texto: c.texto.replace(/oficinas/gi, (m) =>
          m[0] === "O" ? "Oficina" : "oficina",
        ),
      }
    : c,
);

export default function PuertoGigante() {
  const reducir = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const giro = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? [0, 0] : [42, 0],
  );
  const escala = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? [1, 1] : [0.84, 1],
  );
  const fondoY = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? ["0%", "0%"] : ["-6%", "4%"],
  );

  return (
    <section className="relative py-10 md:py-16 px-3 md:px-6">
      <div
        ref={ref}
        style={{ perspective: 1200 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          style={{
            rotateX: giro,
            scale: escala,
            transformOrigin: "center bottom",
            transformStyle: "preserve-3d",
          }}
          className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-[#5FD3CF]/40 shadow-[0_40px_120px_-25px_rgba(37,182,185,0.45)] bg-[#000C2E]"
        >
          {/* Zona superior: el video es el protagonista */}
          <div className="relative min-h-[460px] sm:min-h-[560px] md:min-h-[660px] w-full overflow-hidden flex flex-col justify-between p-6 md:p-12">
            <motion.video
              style={{ y: fondoY }}
              className="pointer-events-none absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover object-center"
              autoPlay
              loop
              muted
              playsInline
              poster={POSTER_PATIO}
            >
              <source src="/videos/almacen-contenedores.mp4" type="video/mp4" />
            </motion.video>

            {/* Capa ligera: solo oscurece arriba (para el título) y funde abajo */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000C2E]/55 via-transparent to-[#011B54]/90"
              aria-hidden
            />

            <div className="relative z-20">
              <p className="text-[11px] font-bold tracking-[0.3em] text-[#5FD3CF] mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                COMERCIO SIN FRONTERAS
              </p>
              <h2 className="ada-titulo text-4xl sm:text-6xl md:text-7xl leading-[0.95] max-w-4xl text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                Tu carga,{" "}
                <span className="text-[#5FD3CF]">en las mejores manos</span>
              </h2>
            </div>

            <p className="relative z-20 text-white/95 max-w-xl text-sm sm:text-base drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Miles de contenedores se mueven cada día. Nosotros nos aseguramos
              de que el tuyo cumpla cada requisito y llegue a destino.
            </p>
          </div>

          {/* Zona inferior: cifras compactas */}
          <div className="relative z-20 bg-[#011B54] px-4 py-4 md:px-10 md:py-5">
            <div
              aria-hidden
              className="absolute inset-x-6 md:inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#5FD3CF]/60 to-transparent"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-3">
              {CIFRAS_AJUSTADAS.map((c, i) => {
                const Icono = c.icono;
                return (
                  <motion.div
                    key={c.texto}
                    initial={reducir ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                    whileHover={reducir ? undefined : { y: -3 }}
                    className="group rounded-xl p-px bg-gradient-to-r from-[#5FD3CF]/60 via-[#25B6B9]/15 to-[#1E6FD9]/50"
                  >
                    <div className="flex items-center gap-3 rounded-[calc(0.75rem-1px)] bg-gradient-to-r from-[#0B2A6B] to-[#011B54] px-3 py-2.5 md:px-4 md:py-3">
                      <div className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] ring-1 ring-white/20 flex items-center justify-center shadow-[0_4px_14px_-4px_rgba(37,182,185,0.8)] transition-transform duration-300 group-hover:scale-110">
                        <Icono className="text-white" size={18} />
                      </div>
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="ada-titulo text-2xl md:text-3xl text-white leading-none">
                          <Contador hasta={c.numero} sufijo={c.sufijo} />
                        </span>
                        <span className="text-[#C4D3EE] text-xs md:text-sm leading-tight">
                          {c.texto}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
