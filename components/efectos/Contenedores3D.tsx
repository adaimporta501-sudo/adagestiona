"use client";
/* ============================================================
   PILA DE CONTENEDORES EN 3D (efecto principal de la portada)
   CSS 3D + framer-motion — Responsivo (celular + escritorio)
   ============================================================ */
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

// Medidas base de un contenedor (px)
const LARGO = 224;
const ALTO = 88;
const FONDO = 88;
const SEPARACION = 10;

type Contenedor = {
  columna: 0 | 1; // 0 = izquierda, 1 = derecha
  fila: 0 | 1; // 0 = frente, 1 = fondo
  piso: number; // 0 = base, 1 = medio, 2 = superior
  color: string;
  logo?: boolean;
};

const PILA: Contenedor[] = [
  { columna: 0, fila: 1, piso: 0, color: "#1E6FD9", logo: true },
  { columna: 1, fila: 1, piso: 0, color: "#0F3D91", logo: true },
  { columna: 0, fila: 0, piso: 0, color: "#0B2A6B", logo: true },
  { columna: 1, fila: 0, piso: 0, color: "#25B6B9", logo: true },
  { columna: 0, fila: 1, piso: 1, color: "#25B6B9", logo: true },
  { columna: 1, fila: 1, piso: 1, color: "#D9E6F5", logo: true },
  { columna: 0, fila: 0, piso: 1, color: "#1E6FD9", logo: true },
  { columna: 0, fila: 0, piso: 2, color: "#25B6B9", logo: true },
];

// Corrugado metálico típico de contenedores
const RAYAS =
  "repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 3px, rgba(1,27,84,0.22) 3px 6px, transparent 6px 15px)";

function Cara({
  ancho,
  alto,
  transform,
  color,
  sombra,
  style,
  children,
}: {
  ancho: number;
  alto: number;
  transform: string;
  color: string;
  sombra: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="absolute overflow-hidden"
      style={{
        width: ancho,
        height: alto,
        transform,
        background: `linear-gradient(180deg, rgba(255,255,255,0.08), ${sombra}), ${RAYAS}, ${color}`,
        border: "1px solid rgba(1, 27, 84, 0.45)",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
        ...style,
      }}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[4px] bg-black/20" />
      <span className="pointer-events-none absolute inset-y-0 right-0 w-[4px] bg-black/20" />
      {children}
    </div>
  );
}

function Caja({
  c,
  indice,
  sinAnimacion,
}: {
  c: Contenedor;
  indice: number;
  sinAnimacion: boolean;
}) {
  const x = c.columna * (LARGO + SEPARACION) - LARGO - SEPARACION / 2;
  const z =
    c.fila === 0 ? FONDO / 2 + SEPARACION / 2 : -FONDO / 2 - SEPARACION / 2;
  const y = -c.piso * (ALTO + 3);

  const esClaro = c.color === "#D9E6F5";
  const esTurquesa = c.color === "#25B6B9";
  const textoPrincipal = esClaro || esTurquesa ? "#011B54" : "#FFFFFF";
  const textoMarca = esClaro ? "#1E6FD9" : esTurquesa ? "#FFFFFF" : "#25B6B9";
  const subtexto = esClaro ? "#0F3D91" : esTurquesa ? "#011B54" : "#A8BCE0";

  return (
    <motion.div
      className="absolute left-0 top-0"
      style={{
        width: LARGO,
        height: ALTO,
        transformStyle: "preserve-3d",
        x,
        z,
      }}
      initial={sinAnimacion ? false : { y: y - 480, opacity: 0, scale: 0.94 }}
      animate={{ y, opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 92,
        damping: 14,
        delay: 0.2 + indice * 0.13,
      }}
    >
      {/* Frente */}
      <Cara
        ancho={LARGO}
        alto={ALTO}
        transform={`translateZ(${FONDO / 2}px)`}
        color={c.color}
        sombra="rgba(1, 27, 84, 0.08)"
      >
        {c.logo && (
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-3 text-center leading-none select-none">
            <span
              className="ada-titulo text-[23px] font-extrabold tracking-wider drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]"
              style={{ color: textoPrincipal }}
            >
              <span style={{ color: textoMarca }}>ADA</span>GESTIONA
            </span>
            <span
              className="mt-1.5 text-[7.5px] font-bold tracking-[0.34em]"
              style={{ color: subtexto }}
            >
              GROUP S.R.L.
            </span>
          </div>
        )}
      </Cara>

      {/* Atrás */}
      <Cara
        ancho={LARGO}
        alto={ALTO}
        transform={`rotateY(180deg) translateZ(${FONDO / 2}px)`}
        color={c.color}
        sombra="rgba(1, 27, 84, 0.32)"
      />

      {/* Puertas (lado derecho) */}
      <Cara
        ancho={FONDO}
        alto={ALTO}
        transform={`rotateY(90deg) translateZ(${LARGO / 2}px)`}
        color={c.color}
        sombra="rgba(1, 27, 84, 0.34)"
        style={{ left: (LARGO - FONDO) / 2 }}
      >
        <div className="absolute inset-y-2 left-1/2 w-[1.5px] -translate-x-1/2 bg-black/45" />
        <div className="absolute inset-y-3 left-[28%] w-[2px] bg-white/30" />
        <div className="absolute inset-y-3 right-[28%] w-[2px] bg-white/30" />
      </Cara>

      {/* Lado izquierdo */}
      <Cara
        ancho={FONDO}
        alto={ALTO}
        transform={`rotateY(-90deg) translateZ(${LARGO / 2}px)`}
        color={c.color}
        sombra="rgba(1, 27, 84, 0.16)"
        style={{ left: (LARGO - FONDO) / 2 }}
      />

      {/* Techo */}
      <Cara
        ancho={LARGO}
        alto={FONDO}
        transform={`rotateX(90deg) translateZ(${ALTO / 2}px)`}
        color={c.color}
        sombra="rgba(255, 255, 255, 0.16)"
        style={{ top: (ALTO - FONDO) / 2 }}
      />

      {/* Piso */}
      <Cara
        ancho={LARGO}
        alto={FONDO}
        transform={`rotateX(-90deg) translateZ(${ALTO / 2}px)`}
        color={c.color}
        sombra="rgba(1, 27, 84, 0.45)"
        style={{ top: (ALTO - FONDO) / 2 }}
      />
    </motion.div>
  );
}

export default function Contenedores3D() {
  const reducir = useReducedMotion() ?? false;
  const [esMovil, setEsMovil] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotacionBaseY = useTransform(mx, [-0.5, 0.5], [-46, -20]);
  const rotacionBaseX = useTransform(my, [-0.5, 0.5], [-14, -26]);

  const giroY = useSpring(rotacionBaseY, { stiffness: 65, damping: 18 });
  const giroX = useSpring(rotacionBaseX, { stiffness: 65, damping: 18 });

  useEffect(() => {
    const actualizarPantalla = () => {
      setEsMovil(window.innerWidth < 640);
    };
    actualizarPantalla();
    window.addEventListener("resize", actualizarPantalla, { passive: true });

    const mover = (e: MouseEvent) => {
      if (window.innerWidth < 640) return;
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", mover, { passive: true });

    return () => {
      window.removeEventListener("resize", actualizarPantalla);
      window.removeEventListener("mousemove", mover);
    };
  }, [mx, my]);

  return (
    <div
      className="relative h-[260px] w-full overflow-hidden sm:h-[410px] sm:overflow-visible lg:h-[510px]"
      style={{ perspective: esMovil ? 1100 : 1450 }}
      aria-hidden
    >
      {/* Halo turquesa y azul marino detrás de la pila */}
      <div className="pointer-events-none absolute inset-[12%] rounded-full bg-gradient-to-tr from-[#0F3D91]/35 via-[#25B6B9]/25 to-[#5FD3CF]/20 blur-3xl" />

      <div
        className="absolute left-[46%] top-[66%] scale-[0.46] sm:left-[45%] sm:top-[63%] sm:scale-[0.8] lg:scale-[0.94]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          style={
            esMovil
              ? { transformStyle: "preserve-3d" }
              : {
                  rotateX: giroX,
                  rotateY: giroY,
                  transformStyle: "preserve-3d",
                }
          }
          animate={
            reducir
              ? undefined
              : esMovil
                ? {
                    rotateX: [-20, -24, -18, -20],
                    rotateY: [-38, -24, -44, -38],
                  }
                : undefined
          }
          transition={
            esMovil
              ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
        >
          {/* Sombra ambiental bajo la pila */}
          <div
            className="pointer-events-none absolute"
            style={{
              width: 520,
              height: 240,
              left: -260,
              top: -120,
              transform: `translateY(${ALTO / 2 + 2}px) rotateX(90deg)`,
              background:
                "radial-gradient(ellipse at center, rgba(1, 27, 84, 0.72) 0%, rgba(37, 182, 185, 0.22) 55%, transparent 75%)",
              filter: "blur(14px)",
            }}
          />

          {/* Cuadrícula de puerto */}
          <div
            className="pointer-events-none absolute"
            style={{
              width: 780,
              height: 540,
              left: -390,
              top: -270,
              transform: `translateY(${ALTO / 2 + 1}px) rotateX(90deg)`,
              background:
                "radial-gradient(closest-side, rgba(37,182,185,0.34), transparent), repeating-linear-gradient(0deg, rgba(95,211,207,0.18) 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, rgba(95,211,207,0.18) 0 1px, transparent 1px 40px)",
              maskImage: "radial-gradient(closest-side, #000 55%, transparent)",
              WebkitMaskImage:
                "radial-gradient(closest-side, #000 55%, transparent)",
            }}
          />

          <div
            style={{
              transformStyle: "preserve-3d",
              transform: `translateY(${-ALTO / 2}px)`,
            }}
          >
            {PILA.map((c, i) => (
              <Caja
                key={`${c.piso}-${c.fila}-${c.columna}`}
                c={c}
                indice={i}
                sinAnimacion={reducir}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
