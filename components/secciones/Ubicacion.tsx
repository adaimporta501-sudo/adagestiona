"use client";
/* ============================================================
   UBICACIÓN + HORARIOS + MAPA
   Dirección y horarios se editan en datos/empresa.ts
   ============================================================ */
import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Navigation } from "lucide-react";
import { HORARIOS, UBICACION, enlaceWhatsApp } from "../datos/empresa";
import { IconoWhatsApp } from "../iconos/IconosRedes";
import { useHorarioAbierto } from "../utilidades/useHorarioAbierto";
import Aparecer from "../utilidades/Aparecer";
import TituloSeccion from "../utilidades/TituloSeccion";

export default function Ubicacion() {
  const ahora = useHorarioAbierto();

  return (
    <section id="ubicacion" className="relative pb-14 md:pb-20 overflow-hidden">
      <div className="absolute -right-32 top-0 w-80 h-80 rounded-full bg-[#25B6B9]/12 blur-3xl" />
      <div className="container mx-auto px-4 max-w-7xl relative">
        <TituloSeccion
          etiqueta="Visítanos"
          titulo="Dónde"
          resaltado="encontrarnos"
          texto="Estamos en Cochabamba. Ven a vernos o escríbenos antes para coordinar tu visita."
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-5 md:gap-6">
          <div className="space-y-4">
            {/* dirección */}
            <Aparecer>
              <motion.div
                whileHover={{ y: -4 }}
                className="flex gap-4 p-5 rounded-3xl bg-[#011B54]/50 border border-[#25B6B9]/15 hover:border-[#25B6B9]/50 transition-colors"
              >
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-[#5FD3CF] font-bold mb-1">OFICINA CENTRAL</p>
                  <p className="font-bold text-lg leading-snug">{UBICACION.ciudad}</p>
                  <p className="text-[#B5C5E6] text-sm">{UBICACION.direccion}</p>
                </div>
              </motion.div>
            </Aparecer>

            {/* horarios */}
            <Aparecer retraso={0.08}>
              <div className="p-5 rounded-3xl bg-[#011B54]/50 border border-[#25B6B9]/15">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#4FB3E8] to-[#1E4FBF] flex items-center justify-center">
                      <Clock className="text-white" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-[#5FD3CF] font-bold">HORARIOS</p>
                      <p className="font-bold text-lg leading-snug">Atención al cliente</p>
                    </div>
                  </div>
                  {ahora && (
                    <span
                      className={`shrink-0 flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${
                        ahora.abierto ? "bg-[#25D366]/20 text-[#4ADE80]" : "bg-white/10 text-[#A8BCE0]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${ahora.abierto ? "bg-[#4ADE80] animate-pulse" : "bg-[#A8BCE0]"}`}
                      />
                      {ahora.abierto ? "Abierto ahora" : "Cerrado ahora"}
                    </span>
                  )}
                </div>
                <ul className="space-y-2">
                  {HORARIOS.map((h) => {
                    const hoy = ahora ? h.dias.includes(ahora.dia) : false;
                    return (
                      <li
                        key={h.etiqueta}
                        className={`flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm border transition-colors ${
                          hoy
                            ? "bg-[#25B6B9]/15 border-[#25B6B9]/50 font-semibold"
                            : "bg-white/[0.04] border-white/5 text-[#B5C5E6]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {hoy && <span className="w-1.5 h-1.5 rounded-full bg-[#25B6B9]" />}
                          {h.etiqueta}
                        </span>
                        <span className={h.texto === "Cerrado" ? "text-[#7F93BC]" : ""}>{h.texto}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Aparecer>

            {/* botones */}
            <Aparecer retraso={0.16}>
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href={UBICACION.comoLlegar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden ada-brillo flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#25B6B9] to-[#1E6FD9] text-white font-bold hover:scale-[1.03] transition-transform"
                >
                  <Navigation size={18} /> Cómo llegar
                </a>
                <a
                  href={enlaceWhatsApp("Hola ADAGESTIONA, quisiera coordinar una visita a la oficina.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#25D366] text-white font-bold hover:scale-[1.03] transition-transform"
                >
                  <IconoWhatsApp className="w-5 h-5" /> Coordinar visita
                </a>
              </div>
            </Aparecer>
          </div>

          {/* mapa */}
          <Aparecer retraso={0.1} className="h-full">
            <div className="relative h-full min-h-[340px] md:min-h-[440px] rounded-3xl overflow-hidden border border-[#25B6B9]/25 shadow-2xl shadow-black/40 bg-[#04154A]">
              <iframe
                title="Ubicación de ADAGESTIONA en Cochabamba"
                src={UBICACION.mapaIncrustado}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
              <motion.a
                href={UBICACION.enlaceMapa}
                target="_blank"
                rel="noopener noreferrer"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-3 right-3 bottom-3 sm:right-auto sm:max-w-xs flex items-center gap-3 p-3 rounded-2xl bg-[#011B54]/90 border border-[#25B6B9]/40 backdrop-blur-md shadow-xl hover:border-[#25B6B9] transition-colors"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center">
                  <MapPin size={20} className="text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm">ADAGESTIONA GROUP</p>
                  <p className="text-xs text-[#B5C5E6] truncate">{UBICACION.direccionCorta}</p>
                </div>
                <ExternalLink size={16} className="text-[#25B6B9] shrink-0" />
              </motion.a>
            </div>
          </Aparecer>
        </div>
      </div>
    </section>
  );
}
