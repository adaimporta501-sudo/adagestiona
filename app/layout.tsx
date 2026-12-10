/* ============================================================
   LAYOUT (envuelve toda la página)
   - Título y descripción para Google
   - Icono de la pestaña: /public/images/icon.jpeg
   - Imagen que se ve al compartir el link en WhatsApp/Facebook
   - Fuentes: Manrope (texto) y Barlow Condensed (títulos, igual que el banner)
   ============================================================ */
import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import "./globals.css";
import EstilosGlobales from "@/components/utilidades/EstilosGlobales";

const fuenteTexto = Manrope({
  subsets: ["latin"],
  variable: "--fuente-texto",
  display: "swap",
});

const fuenteTitulos = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--fuente-titulos",
  display: "swap",
});

const TITULO =
  "ADAGESTIONA GROUP S.R.L. | Agencia Despachante de Aduana en Cochabamba";
const DESCRIPCION =
  "Agencia despachante de aduana en Cochabamba, Bolivia. Importaciones, exportaciones, declaración de mercancías y pólizas de importación, clasificación arancelaria y asesoramiento técnico y logístico. Tu seguridad, nuestra prioridad.";

export const metadata: Metadata = {
  // TODO: cambiar por el dominio real cuando lo tengan (ej. https://adagestiona.com)
  metadataBase: new URL("https://adagestiona.com"),
  title: {
    default: TITULO,
    template: "%s | ADAGESTIONA GROUP",
  },
  description: DESCRIPCION,
  keywords: [
    "despachante de aduana",
    "agencia despachante de aduana",
    "aduana Bolivia",
    "despachante de aduana Cochabamba",
    "póliza de importación",
    "declaración de mercancías de importación",
    "importaciones",
    "exportaciones",
    "clasificación arancelaria",
    "ADAGESTIONA",
  ],
  icons: {
    icon: "/images/logo.jpeg",
    shortcut: "/images/logo.jpeg",
    apple: "/images/logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "es_BO",
    siteName: "ADAGESTIONA GROUP S.R.L.",
    title: TITULO,
    description: DESCRIPCION,
    images: [
      { url: "/images/logo.jpeg", alt: "Logo ADAGESTIONA GROUP S.R.L." },
    ],
  },
  twitter: {
    card: "summary",
    title: TITULO,
    description: DESCRIPCION,
    images: ["/images/logo.jpeg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#011B54",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${fuenteTexto.variable} ${fuenteTitulos.variable} antialiased bg-[#000C2E]`}
        style={{ fontFamily: "var(--fuente-texto), sans-serif" }}
      >
        <EstilosGlobales />
        {children}
      </body>
    </html>
  );
}
