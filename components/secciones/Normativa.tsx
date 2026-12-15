/* ============================================================
   NORMATIVA / CIRCULARES DE ADUANA + ARANCEL ADUANERO
   Dos bloques: enlace a las circulares oficiales y acceso
   al Arancel Aduanero de Importaciones (web oficial y PDF).
   ============================================================ */
import {
  BookOpen,
  ExternalLink,
  FileText,
  Landmark,
  Scale,
} from "lucide-react";
import { URL_CIRCULARES_ADUANA } from "../datos/tipoCambio";
import Aparecer from "../utilidades/Aparecer";

// Arancel en el sitio oficial de la Aduana Nacional
const URL_ARANCEL_ADUANA = "https://www.aduana.gob.bo/arancel_importaciones";

// PDF guardado en la carpeta /public (el nombre tiene espacios, por eso se codifica)
const URL_ARANCEL_PDF = encodeURI(
  "/Arancel Aduanero de Importaciones 2026 MEFP.pdf",
);

export default function Normativa() {
  return (
    <section className="pb-14 md:pb-20 container mx-auto px-4 max-w-5xl">
      <div className="space-y-5 md:space-y-6">
        {/* ---------- Circulares y normativa ---------- */}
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
                  en el sitio oficial de la Aduana Nacional. Si tienes dudas
                  sobre cómo te afectan, te asesoramos.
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

        {/* ---------- Arancel Aduanero de Importaciones ---------- */}
        <Aparecer>
          <div className="relative overflow-hidden rounded-3xl border border-[#25B6B9]/30 bg-gradient-to-r from-[#0B3A8C] via-[#04245F] to-[#011B54] p-6 md:p-8">
            <div className="absolute inset-0 ada-cuadricula opacity-60" />
            <div className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-[#1E6FD9]/25 blur-3xl" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-5">
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center shadow-xl">
                <Scale className="text-white" size={30} />
              </div>
              <div className="flex-1">
                <p className="text-[11px] font-bold tracking-[0.25em] text-[#5FD3CF] mb-1">
                  CONSULTA TU PARTIDA
                </p>
                <h3 className="ada-titulo text-3xl md:text-4xl leading-none mb-2">
                  Arancel Aduanero de Importaciones
                </h3>
                <p className="text-[#B5C5E6] text-sm md:text-base">
                  Revisa las partidas arancelarias y los gravámenes aplicables a
                  tu mercancía en el sitio oficial o descarga la edición 2026 en
                  PDF. Si no sabes cuál es tu partida, te ayudamos a
                  clasificarla.
                </p>
              </div>
              <div className="shrink-0 flex flex-col gap-3">
                <a
                  href={URL_ARANCEL_ADUANA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative overflow-hidden ada-brillo inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#011B54] font-bold hover:scale-105 transition-transform"
                >
                  <ExternalLink size={18} /> Consultar en línea
                </a>
                <a
                  href={URL_ARANCEL_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#5FD3CF]/60 text-white font-bold hover:bg-[#5FD3CF]/10 hover:scale-105 transition"
                >
                  <FileText size={18} /> Ver PDF 2026
                </a>
              </div>
            </div>
          </div>
        </Aparecer>
      </div>
    </section>
  );
}
