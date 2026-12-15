"use client";
/* ============================================================
   MENÚ DE ARRIBA (con logo y botón de asesoría)
   ============================================================ */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MENU } from "../datos/contenido";
import { LOGO, enlaceWhatsApp } from "../datos/empresa";
import { IconoWhatsApp } from "../iconos/IconosRedes";

export default function BarraNavegacion() {
  const [conScroll, setConScroll] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [activo, setActivo] = useState("inicio");

  useEffect(() => {
    const alHacerScroll = () => setConScroll(window.scrollY > 30);
    alHacerScroll();
    window.addEventListener("scroll", alHacerScroll, { passive: true });

    // Marca en el menú la sección que se está viendo
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => e.isIntersecting && setActivo(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    MENU.forEach((m) => {
      const el = document.getElementById(m.id);
      if (el) observador.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", alHacerScroll);
      observador.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        conScroll || menuAbierto
          ? "bg-[#011B54]/85 backdrop-blur-xl border-b border-[#25B6B9]/15 shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-[68px] md:h-20">
        <a href="#inicio" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO}
            alt="Logo ADAGESTIONA"
            className="w-11 h-11 rounded-xl object-cover ring-1 ring-[#25B6B9]/40 shadow-lg shadow-[#25B6B9]/20"
          />
          <span className="leading-none">
            <span className="block font-bold text-base md:text-lg tracking-wide">
              <span className="text-[#25B6B9]">ADA</span>GESTIONA
              <span className="font-light text-white/80"> GROUP S.R.L.</span>
            </span>
            <span className="hidden sm:block text-[10px] tracking-[0.2em] text-[#5FD3CF] mt-1">
              AGENCIA DESPACHANTE DE ADUANA
            </span>
          </span>
        </a>

        <div className="hidden xl:flex items-center gap-1">
          {MENU.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="relative px-4 py-2 text-sm font-medium text-[#A8BCE0] hover:text-white transition-colors"
            >
              {activo === m.id && (
                <motion.span
                  layoutId="pastilla-menu"
                  className="absolute inset-0 rounded-full bg-[#25B6B9]/15 border border-[#25B6B9]/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{m.texto}</span>
            </a>
          ))}
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden ada-brillo ml-3 px-5 py-2.5 bg-gradient-to-r from-[#25B6B9] to-[#1E6FD9] text-white font-bold rounded-lg text-sm hover:scale-105 transition-transform"
          >
            Solicitar Asesoría
          </a>
        </div>

        <button
          className="xl:hidden p-2 rounded-lg bg-white/5 border border-white/10"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Menú"
        >
          {menuAbierto ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menú del celular */}
      <AnimatePresence>
        {menuAbierto && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden overflow-hidden"
          >
            <div className="px-5 py-3 flex flex-col">
              {MENU.map((m, k) => (
                <motion.a
                  key={m.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: k * 0.05 }}
                  href={`#${m.id}`}
                  onClick={() => setMenuAbierto(false)}
                  className={`py-3 text-lg font-medium border-b border-white/5 ${
                    activo === m.id ? "text-[#25B6B9]" : ""
                  }`}
                >
                  {m.texto}
                </motion.a>
              ))}
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="my-4 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#25D366] text-white font-bold"
              >
                <IconoWhatsApp className="w-5 h-5" /> Escribir por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
