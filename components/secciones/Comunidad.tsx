"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";

type TarjetaComunidad = {
  titulo: string;
  subtitulo: string;
  descripcion: string;
  imagen: string;
};

const TARJETAS_COMUNIDAD: TarjetaComunidad[] = [
  {
    titulo: "Equipo Operativo y Aduanero",
    subtitulo: "Acompañamiento en cada trámite",
    descripcion:
      "Especialistas atentos a cada etapa de importación y exportación para que tu carga avance sin contratiempos.",
    imagen: "/images/equipo-operaciones.jpg",
  },
  {
    titulo: "Comunidad y Cercanía",
    subtitulo: "Relación directa desde Cochabamba",
    descripcion:
      "Trabajamos codo a codo con clientes, proveedores y aliados logísticos con comunicación clara y respaldo real.",
    imagen: "/images/comunidad-ada.jpg",
  },
  {
    titulo: "Compromiso con tu Carga",
    subtitulo: "Precisión y confianza",
    descripcion:
      "Cada despacho cuenta con revisión cuidadosa y enfoque humano para cuidar el tiempo y la inversión de tu empresa.",
    imagen: "/images/equipo-principal.jpg",
  },
];

export default function Comunidad() {
  return (
    <section
      id="comunidad"
      className="relative overflow-hidden bg-[#011B54] py-20 text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,182,185,0.16),transparent_55%)]" />

      <div className="relative z-10 container mx-auto max-w-6xl px-4">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#25B6B9]/30 bg-[#0B2A6B]/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#5FD3CF] uppercase">
            <Users className="h-3.5 w-3.5" /> Comunidad ADAGESTIONA
          </span>
          <h2 className="ada-titulo mt-4 text-3xl font-extrabold tracking-wide sm:text-4xl">
            Las personas detrás de{" "}
            <span className="text-[#25B6B9]">ADAGESTIONA</span> GROUP S.R.L.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A8BCE0] sm:text-base">
            Más allá de contenedores y documentación, nuestra fuerza está en el
            equipo y la comunidad que construye confianza en cada operación.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TARJETAS_COMUNIDAD.map((item, idx) => (
            <motion.article
              key={item.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0B2A6B]/65 shadow-lg transition-colors hover:border-[#25B6B9]/45"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0F3D91]/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold tracking-wider text-[#5FD3CF] uppercase">
                  {item.subtitulo}
                </p>
                <h3 className="mt-1 text-lg font-bold text-white">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8BCE0]">
                  {item.descripcion}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
