/* ============================================================
   ESTILOS Y ANIMACIONES GENERALES
   Animaciones CSS que usa toda la página (cintas, brillos,
   escáner, títulos). Se carga una sola vez desde layout.tsx.
   ============================================================ */
export default function EstilosGlobales() {
  return (
    <style>{`
      html { scroll-behavior: smooth; background: #000C2E; }
      section[id] { scroll-margin-top: 80px; }

      /* Títulos con el estilo del banner: letra condensada, inclinada y en mayúsculas */
      .ada-titulo {
        font-family: var(--fuente-titulos), sans-serif;
        font-weight: 800;
        font-style: italic;
        text-transform: uppercase;
        letter-spacing: 0.01em;
      }

      /* Cinta infinita */
      @keyframes ada-cinta { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .ada-cinta { animation: ada-cinta 38s linear infinite; }
      .ada-cinta:hover { animation-play-state: paused; }

      /* Brillo que cruza los botones */
      @keyframes ada-brillo { from { transform: translateX(-120%) skewX(-20deg); } to { transform: translateX(260%) skewX(-20deg); } }
      .ada-brillo::after { content: ""; position: absolute; top: 0; bottom: 0; width: 40%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);
        animation: ada-brillo 3.2s ease-in-out infinite; }

      /* Texto con degradado que se mueve */
      @keyframes ada-degradado { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
      .ada-texto-degradado { background-size: 200% 200%; animation: ada-degradado 5s ease infinite; }

      /* Línea punteada que avanza (rutas) */
      @keyframes ada-ruta { to { stroke-dashoffset: -60; } }
      .ada-ruta { animation: ada-ruta 3s linear infinite; }

      /* Línea de "escáner" que baja sobre la foto del puerto */
      @keyframes ada-escaner { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
      .ada-escaner { animation: ada-escaner 5s ease-in-out infinite; }

      /* Cuadrícula de fondo tipo plano técnico */
      .ada-cuadricula {
        background-image:
          linear-gradient(rgba(37,182,185,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,182,185,0.08) 1px, transparent 1px);
        background-size: 48px 48px;
      }

      @media (prefers-reduced-motion: reduce) {
        .ada-cinta, .ada-brillo::after, .ada-texto-degradado, .ada-ruta, .ada-escaner { animation: none !important; }
        html { scroll-behavior: auto; }
      }
    `}</style>
  );
}
