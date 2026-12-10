"use client";
/* ============================================================
   BOTÓN FLOTANTE DE WHATSAPP (esquina de abajo a la derecha)
   ============================================================ */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { enlaceWhatsApp } from "../datos/empresa";
import { IconoWhatsApp } from "../iconos/IconosRedes";

export default function BotonWhatsApp() {
  const [globito, setGlobito] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setGlobito(true), 4000);
    const t2 = setTimeout(() => setGlobito(false), 12000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-3">
      <AnimatePresence>
        {globito && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20 }}
            className="hidden sm:block bg-white text-[#011B54] text-sm font-semibold px-4 py-3 rounded-2xl rounded-br-sm shadow-xl"
          >
            ¿Hablamos de tu operación? 👋
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href={enlaceWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 1 }}
        whileHover={{ scale: 1.12, rotate: 8 }}
        whileTap={{ scale: 0.92 }}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.5)]"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
        <IconoWhatsApp className="relative w-7 h-7 md:w-8 md:h-8" />
      </motion.a>
    </div>
  );
}
