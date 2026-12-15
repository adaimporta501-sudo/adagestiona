"use client";
/* ============================================================
   PIE DE PÁGINA (logo, dirección, redes sociales)
   ============================================================ */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import {
  LEMA,
  LOGO,
  NOMBRE_EMPRESA,
  SUBTITULO,
  UBICACION,
} from "../datos/empresa";
import { LISTA_REDES } from "../iconos/IconosRedes";

export default function PiePagina() {
  const [anio, setAnio] = useState<number>(2026);

  useEffect(() => {
    setAnio(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#011B54] border-t border-[#25B6B9]/20 pt-12 pb-6">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <a href="#inicio" className="flex items-center gap-4 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={LOGO}
                alt="Logo ADAGESTIONA"
                className="w-20 h-20 rounded-2xl object-cover ring-1 ring-[#25B6B9]/40"
              />
              <div>
                <strong className="text-xl tracking-wide">
                  <span className="text-[#25B6B9]">ADA</span>GESTIONA{" "}
                  <span className="font-light">GROUP S.R.L.</span>
                </strong>
                <p className="text-[#5FD3CF] text-sm">{SUBTITULO}</p>
              </div>
            </a>
            <p className="text-[#A8BCE0] text-sm max-w-sm">
              {LEMA}. Gestión aduanera sin preocupaciones.
            </p>
            <a
              href={UBICACION.enlaceMapa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-sm text-[#A8BCE0] hover:text-[#25B6B9] transition-colors"
            >
              <MapPin size={16} className="text-[#25B6B9]" />{" "}
              {UBICACION.direccion}
            </a>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-lg">Síguenos</h4>
            {/* Móvil: dos tarjetas que ocupan todo el ancho. PC: botones grandes juntos */}
            <div className="grid grid-cols-2 gap-4 md:flex md:gap-5">
              {LISTA_REDES.map(({ nombre, enlace, Icono, hover }) => (
                <motion.a
                  key={nombre}
                  href={enlace}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nombre}
                  whileHover={{ y: -6, rotate: -6, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`h-20 md:h-16 md:w-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all ${hover}`}
                >
                  <Icono className="w-9 h-9 md:w-8 md:h-8" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-5 text-center md:text-left text-sm text-[#A8BCE0]">
          © {anio} {NOMBRE_EMPRESA} Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
