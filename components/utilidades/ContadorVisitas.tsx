"use client";

import { useEffect, useState } from "react";
import { Activity } from "lucide-react";

export default function ContadorVisitas() {
  const [visitas, setVisitas] = useState<number | null>(null);

  useEffect(() => {
    try {
      const clave = "ada_contador_visitas";
      const actual = Number(localStorage.getItem(clave) || "0");
      const yaContoEnSesion = sessionStorage.getItem("ada_sesion_contada");
      const nuevoTotal = yaContoEnSesion ? Math.max(actual, 1) : actual + 1;

      localStorage.setItem(clave, String(nuevoTotal));
      sessionStorage.setItem("ada_sesion_contada", "1");
      setVisitas(nuevoTotal);
    } catch {
      setVisitas(1);
    }
  }, []);

  if (visitas === null) return null;

  return (
    <div className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#25B6B9]/35 bg-gradient-to-r from-[#000C2E]/90 via-[#04245F]/80 to-[#000C2E]/90 px-4 py-1.5 text-xs shadow-[0_8px_24px_-8px_rgba(37,182,185,0.35)] backdrop-blur-md transition-all duration-300 hover:border-[#5FD3CF]/70">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#25B6B9]/15 text-[#5FD3CF] ring-1 ring-[#25B6B9]/30">
        <Activity size={12} />
      </span>
      <span className="tracking-wide text-[#A8BCE0]">
        Visitas en este equipo
      </span>
      <span className="h-3.5 w-px bg-white/15" aria-hidden />
      <span className="font-bold tabular-nums text-[#5FD3CF]">
        {visitas.toLocaleString("es-BO")}
      </span>
    </div>
  );
}
