"use client";
/* ============================================================
   PORTADA (lo primero que se ve)
   Video del puerto de fondo + texto + pila de contenedores 3D
   ============================================================ */
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PALABRAS_QUE_CAMBIAN, VENTAJAS_PORTADA } from "../datos/contenido";
import { IMAGENES, LEMA, enlaceWhatsApp } from "../datos/empresa";
import { IconoWhatsApp } from "../iconos/IconosRedes";
import Contenedores3D from "../efectos/Contenedores3D";

const VIDEO_HORIZONTAL = "/videos/video-portada.mp4";
const VIDEO_VERTICAL = "/videos/video-portada-vertical.mp4";
const CONSULTA_CELULAR = "(max-width: 767px)";

export default function Portada() {
  const { scrollY } = useScroll();
  const fondoY = useTransform(scrollY, [0, 700], [0, 160]);
  const [palabra, setPalabra] = useState(0);
  /* null = aún no sabemos el tamaño de pantalla (evita descargar los dos videos) */
  const [esCelular, setEsCelular] = useState<boolean | null>(null);

  useEffect(() => {
    const id = setInterval(
      () => setPalabra((p) => (p + 1) % PALABRAS_QUE_CAMBIAN.length),
      2200,
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(CONSULTA_CELULAR);
    const actualizar = () => setEsCelular(mq.matches);
    actualizar();
    mq.addEventListener("change", actualizar);
    return () => mq.removeEventListener("change", actualizar);
  }, []);

  const videoFondo = esCelular ? VIDEO_VERTICAL : VIDEO_HORIZONTAL;

  return (
    <section
      id="inicio"
      className="relative flex items-center overflow-hidden pt-28 pb-10 md:pt-32 md:pb-16 min-h-[100svh] lg:min-h-screen bg-[#000C2E]"
    >
      {/* Foto mientras se decide qué video cargar */}
      {esCelular === null && (
        <div
          aria-hidden
          style={{ backgroundImage: `url('${IMAGENES.portada}')` }}
          className="absolute inset-0 bg-cover bg-center"
        />
      )}

      {/* VIDEO DE FONDO: vertical en celular, horizontal en tablet/PC.
          Se mueve más lento que el scroll (efecto profundidad) */}
      {esCelular !== null && (
        <motion.video
          key={videoFondo}
          style={{ y: fondoY }}
          className="pointer-events-none absolute inset-x-0 -top-10 -bottom-10 h-[calc(100%+5rem)] w-full object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={IMAGENES.portada}
          aria-hidden
        >
          <source src={videoFondo} type="video/mp4" />
        </motion.video>
      )}

      {/* Capas ligeras. En celular: velo parejo de arriba a abajo (el texto ocupa todo el ancho).
          En tablet/PC: solo se oscurece el lado del texto y el video luce a la derecha */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000C2E]/55 via-[#011B54]/30 to-[#000C2E]/60 md:bg-gradient-to-r md:from-[#000C2E]/85 md:via-[#011B54]/45 md:to-[#011B54]/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000C2E] via-transparent to-[#000C2E]/40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 ada-cuadricula opacity-20"
      />

      {/* luces */}
      <motion.div
        animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-24 right-[8%] w-60 md:w-80 h-60 md:h-80 rounded-full bg-[#1E6FD9]/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-10 left-[20%] w-60 h-60 rounded-full bg-[#25B6B9]/20 blur-3xl"
      />

      {/* ruta de carga animada */}
      <svg
        className="absolute inset-0 w-full h-full opacity-40 hidden md:block pointer-events-none"
        viewBox="0 0 1200 700"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-20 560 C 250 380, 450 640, 700 420 S 1050 180, 1230 260"
          stroke="#25B6B9"
          strokeWidth="2"
          strokeDasharray="8 10"
          className="ada-ruta"
        />
        <circle r="6" fill="#5FD3CF">
          <animateMotion
            dur="9s"
            repeatCount="indefinite"
            path="M-20 560 C 250 380, 450 640, 700 420 S 1050 180, 1230 260"
          />
        </circle>
      </svg>

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-4 lg:gap-6 items-center">
          {/* texto */}
          <div className="min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="ada-titulo text-[#25B6B9] text-lg sm:text-2xl mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
            >
              “{LEMA}”
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="ada-titulo text-[2.9rem] sm:text-7xl lg:text-[5.4rem] leading-[0.92] mb-5 break-words drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
            >
              Tu{" "}
              <span className="relative inline-block align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PALABRAS_QUE_CAMBIAN[palabra]}
                    initial={{ y: 40, opacity: 0, filter: "blur(8px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -40, opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.45 }}
                    className="inline-block pr-2 text-transparent bg-clip-text bg-gradient-to-r from-[#5FD3CF] via-[#25B6B9] to-[#4FB3E8] ada-texto-degradado"
                  >
                    {PALABRAS_QUE_CAMBIAN[palabra]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              sin preocupaciones.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-base md:text-lg text-[#E3EBF8] mb-7 max-w-xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]"
            >
              Agencia despachante de aduana. Conectamos tu negocio con el
              comercio internacional, con atención cercana y acompañamiento en
              cada etapa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mb-8"
            >
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden ada-brillo inline-flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-[#25B6B9] to-[#1E6FD9] text-white font-bold rounded-xl hover:scale-105 hover:shadow-[0_0_40px_rgba(37,182,185,0.5)] transition-all"
              >
                <IconoWhatsApp className="w-5 h-5" />
                Conversemos por WhatsApp
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center px-7 py-4 bg-[#000C2E]/40 border border-white/25 font-semibold rounded-xl hover:bg-white/10 hover:border-[#25B6B9]/60 transition-all backdrop-blur-md"
              >
                Conocer servicios
              </a>
            </motion.div>

            <div className="grid grid-cols-3 gap-2.5 md:gap-3 max-w-xl">
              {VENTAJAS_PORTADA.map((v, k) => (
                <motion.div
                  key={v.titulo}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + k * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="p-3 rounded-2xl bg-[#011B54]/55 border border-[#25B6B9]/30 backdrop-blur-md"
                >
                  <v.icono className="mb-1.5 text-[#25B6B9]" size={22} />
                  <p className="font-bold text-[11px] sm:text-sm leading-tight">
                    {v.titulo}
                  </p>
                  <p className="text-[#A8BCE0] text-[10px] sm:text-xs hidden sm:block">
                    {v.detalle}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* contenedores 3D: solo en pantallas grandes, en celular el video es el protagonista */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <Contenedores3D />
            <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-[#5FD3CF]/80 hidden lg:block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              MUEVE EL MOUSE
            </p>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#nosotros"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 text-[#A8BCE0] hover:text-[#25B6B9] hidden lg:block"
        aria-label="Bajar"
      >
        <ChevronDown size={30} />
      </motion.a>
    </section>
  );
}
