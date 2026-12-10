"use client";
/* ============================================================
   GALERÍA DE FOTOS (barcos, contenedores, carga aérea)
   Las fotos se cambian en datos/contenido.ts → GALERIA
   ============================================================ */
import { motion } from "framer-motion";
import { GALERIA } from "../datos/contenido";
import Aparecer from "../utilidades/Aparecer";
import TituloSeccion from "../utilidades/TituloSeccion";

export default function Galeria() {
  return (
    <section className="py-14 md:py-20 container mx-auto px-4 max-w-7xl">
      <TituloSeccion
        etiqueta="Mar, aire y tierra"
        titulo="Mercancías que"
        resaltado="llegan a destino"
        texto="Coordinamos tu operación de principio a fin."
      />
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[150px] sm:auto-rows-[190px] md:auto-rows-[220px] gap-3 md:gap-4">
        {GALERIA.map((g, i) => (
          <Aparecer key={g.titulo} retraso={i * 0.08} className={g.clases}>
            <div className="h-full" style={{ perspective: 1000 }}>
              <motion.div
                whileHover="encima"
                whileTap="encima"
                variants={{ encima: { rotateX: 4, rotateY: -6, z: 30 } }}
                transition={{ type: "spring", stiffness: 150, damping: 18 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-full w-full rounded-2xl md:rounded-3xl overflow-hidden border border-[#25B6B9]/20 cursor-pointer bg-[#04154A]"
              >
                <motion.img
                  src={g.foto}
                  alt={g.titulo}
                  loading="lazy"
                  variants={{ encima: { scale: 1.12 } }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000C2E] via-[#011B54]/10 to-transparent" />
                <motion.div
                  variants={{ encima: { opacity: 1 } }}
                  initial={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-br from-[#25B6B9]/25 to-[#1E6FD9]/25"
                />
                <p className="absolute bottom-3 left-4 right-3 ada-titulo text-lg md:text-2xl">{g.titulo}</p>
              </motion.div>
            </div>
          </Aparecer>
        ))}
      </div>
    </section>
  );
}
