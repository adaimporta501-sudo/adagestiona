/* ============================================================
   NORMATIVA / CIRCULARES DE ADUANA
   Banner con enlace directo a las circulares y normativa
   oficial de la Aduana Nacional sin fechas ni valores fijos.
   ============================================================ */
import { BookOpen, ExternalLink, Landmark } from "lucide-react";
import { URL_CIRCULARES_ADUANA } from "../datos/tipoCambio";
import Aparecer from "../utilidades/Aparecer";

export default function Normativa() {
  return (
    <section className="pb-14 md:pb-20 container mx-auto px-4 max-w-5xl">
      <Aparecer>
        <div className="relative overflow-hidden rounded-3xl border border-[#25B6B9]/30 bg-gradient-to-r from-[#011B54] via-[#04245F] to-[#0B3A8C] p-6 md:p-8">
          <div className="absolute inset-0 ada-cuadricula opacity-60" />
          <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-[#25B6B9]/25 blur-3xl" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center shadow-xl">
              <Landmark className="text-white" size={30} />
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-bold tracking-[0.25em] text-[#5FD3CF] mb-1">
                MANTENTE AL DÍA
              </p>
              <h3 className="ada-titulo text-3xl md:text-4xl leading-none mb-2">
                Circulares y normativa aduanera
              </h3>
              <p className="text-[#B5C5E6] text-sm md:text-base">
                Consulta las circulares, cotizaciones y disposiciones vigentes
                en el sitio oficial de la Aduana Nacional. Si tienes dudas sobre
                cómo te afectan, te asesoramos.
              </p>
            </div>
            <a
              href={URL_CIRCULARES_ADUANA}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden ada-brillo shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#011B54] font-bold hover:scale-105 transition-transform"
            >
              <BookOpen size={18} /> Ver Circulares Aduana{" "}
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </Aparecer>
    </section>
  );
}
