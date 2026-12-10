// components/datos/tipoCambio.ts
export interface CotizacionSemanalAduana {
  valorUsd: string | null; // Coloca aquí el valor exacto leído del PDF de la Aduana
  moneda: string;
  circular: string;
  fechaPublicacion: string;
  semanaVigencia: string;
  urlReferencia: string;
}

export const COTIZACION_SEMANAL: CotizacionSemanalAduana = {
  valorUsd: null,
  moneda: "BOB por USD",
  circular: "293/2026",
  fechaPublicacion: "04/12/2026",
  semanaVigencia: "07 al 13 de diciembre de 2026",
  urlReferencia: "https://www.aduana.gob.bo/NOR_circulares",
};