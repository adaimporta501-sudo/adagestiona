// components/secciones/CotizacionAduana.tsx
"use client";

import { ExternalLink, FileSpreadsheet } from "lucide-react";
import { COTIZACION_SEMANAL } from "../datos/tipoCambio";

export default function CotizacionAduana() {
  const tieneValor = Boolean(COTIZACION_SEMANAL.valorUsd);

  return (
    <section id="cotizacion-aduana" className="px-3 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-[#5FD3CF]/40 bg-gradient-to-br from-[#0B2A6B]/95 via-[#011B54] to-[#000C2E] p-6 text-white shadow-[0_24px_70px_-20px_rgba(37,182,185,0.35)] md:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5FD3CF]/35 bg-[#25B6B9]/15 px-3 py-1 text-[11px] font-bold tracking-[0.2em] text-[#5FD3CF] uppercase">
              <FileSpreadsheet size={13} /> Circular{" "}
              {COTIZACION_SEMANAL.circular} • BCB / Aduana
            </span>

            <h2 className="ada-titulo mt-3 text-3xl sm:text-4xl text-white">
              {tieneValor ? (
                <>
                  Tipo de cambio semanal:{" "}
                  <span className="text-[#5FD3CF]">
                    {COTIZACION_SEMANAL.valorUsd}
                  </span>{" "}
                  <span className="text-xl text-[#C4D3EE]">
                    {COTIZACION_SEMANAL.moneda}
                  </span>
                </>
              ) : (
                <>
                  Cotización semanal{" "}
                  <span className="text-[#5FD3CF]">pendiente de cargar</span>
                </>
              )}
            </h2>

            <p className="mt-2 text-sm text-[#C4D3EE]">
              Vigencia: {COTIZACION_SEMANAL.semanaVigencia} (publicado el{" "}
              {COTIZACION_SEMANAL.fechaPublicacion}).
            </p>
          </div>

          <a
            href={COTIZACION_SEMANAL.urlReferencia}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-[#5FD3CF]/40 bg-[#000C2E]/80 px-4 py-3 text-sm font-semibold text-[#5FD3CF] transition-colors hover:bg-[#25B6B9]/20"
          >
            Ver circulares Aduana <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
