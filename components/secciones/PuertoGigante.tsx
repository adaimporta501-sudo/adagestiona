"use client";
/* ============================================================
   PUERTO GIGANTE (efecto 3D al hacer scroll)
   Video de fondo como protagonista + texto superior
   y una franja sobria de datos de la empresa abajo.
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Globe, Layers, MapPin, UserCheck } from "lucide-react";
import { CIFRAS } from "../datos/contenido";
import { IMAGENES } from "../datos/empresa";
import Contador from "../utilidades/Contador";

const POSTER_PATIO =
  (IMAGENES as Record<string, string | undefined>).patioGigante ??
  "/images/barco-contenedores.jpg";

// Pon aquí tu endpoint activo de contador global si usas uno (evitando el 410 de counterapi.dev)
const URL_CONTADOR_GLOBAL = "";

// Base que se suma a las visitas reales para el número mostrado.
// Ejemplo: base 160 + 1 visita real = 161 (el "1" real sale en otro color).
// Para quitar la simulación más adelante, pon VISITAS_BASE = 0.
const VISITAS_BASE = 160;

/* Muestra el total (base + reales) y pinta con otro color los últimos
   dígitos que corresponden a las visitas reales:
   161 -> real = 1  -> el "1" final de otro color
   170 -> real = 10 -> el "70" final de otro color */
function NumeroVisitas({ real }: { real: number }) {
  const total = VISITAS_BASE + real;
  const texto = total.toLocaleString("es-BO");
  const caracteres = texto.split("");
  const marcados = new Array<boolean>(caracteres.length).fill(false);

  let restantes = Math.max(1, String(real).length);
  for (let i = caracteres.length - 1; i >= 0 && restantes > 0; i--) {
    if (/\d/.test(caracteres[i])) {
      marcados[i] = true;
      restantes--;
    }
  }

  return (
    <>
      <span>+</span>
      {caracteres.map((c, i) => (
        <span key={i} className={marcados[i] ? "text-[#5FD3CF]" : undefined}>
          {c}
        </span>
      ))}
    </>
  );
}

export default function PuertoGigante() {
  const reducir = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const [visitas, setVisitas] = useState<number | null>(null);

  useEffect(() => {
    let activo = true;
    const yaContado = sessionStorage.getItem("ada_visita_puerto");

    if (!URL_CONTADOR_GLOBAL) {
      // Respaldo local si aún no conectas un endpoint global activo
      try {
        const prev = Number(localStorage.getItem("ada_visitas_local") || "0");
        const next = yaContado ? Math.max(prev, 1) : prev + 1;
        localStorage.setItem("ada_visitas_local", String(next));
        sessionStorage.setItem("ada_visita_puerto", "1");
        if (activo) setVisitas(next);
      } catch {
        if (activo) setVisitas(1);
      }
      return () => {
        activo = false;
      };
    }

    const endpoint = yaContado
      ? `${URL_CONTADOR_GLOBAL}/get`
      : `${URL_CONTADOR_GLOBAL}/hit`;

    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!activo) return;
        const valor =
          typeof data?.value === "number"
            ? data.value
            : typeof data?.count === "number"
              ? data.count
              : null;
        if (typeof valor === "number") {
          setVisitas(valor);
          sessionStorage.setItem("ada_visita_puerto", "1");
        }
      })
      .catch(() => {});

    return () => {
      activo = false;
    };
  }, []);

  // Cifras tomadas de CIFRAS (si existen) para personalizado y servicios
  const cifrasSinOficina = CIFRAS.filter((c) => !/oficina/i.test(c.texto));

  const cifraServicios = cifrasSinOficina.find((c) =>
    /servicio/i.test(c.texto),
  ) ?? { numero: 5, sufijo: "" };

  const cifraPersonalizado = cifrasSinOficina.find((c) =>
    /personaliz/i.test(c.texto),
  ) ?? { numero: 100, sufijo: "%" };

  // Orden de jerarquía: 1. Bolivia (sede) | 2. Atención | 3. Servicios | 4. Visitas
  const indicadores = [
    {
      id: "sede",
      principal: true,
      icono: MapPin,
      tipo: "texto" as const,
      superior: "Nuestra sede",
      valorTexto: "Bolivia",
      numero: 0,
      sufijo: "",
      etiqueta: "Oficina con atención directa",
      descripcion: "",
    },
    {
      id: "atencion",
      principal: false,
      icono: UserCheck,
      tipo: "contador" as const,
      superior: "",
      valorTexto: "",
      numero: cifraPersonalizado.numero,
      sufijo: cifraPersonalizado.sufijo,
      etiqueta: "Atención personalizada",
      descripcion: "Seguimiento en cada trámite",
    },
    {
      id: "servicios",
      principal: false,
      icono: Layers,
      tipo: "contador" as const,
      superior: "",
      valorTexto: "",
      numero: cifraServicios.numero,
      sufijo: cifraServicios.sufijo,
      etiqueta: "Servicios aduaneros",
      descripcion: "Para cada tipo de operación",
    },
    {
      id: "visitas",
      principal: false,
      icono: Globe,
      tipo: "visitas" as const,
      superior: "",
      valorTexto: "",
      numero: 0,
      sufijo: "",
      etiqueta: "Visitas al sitio",
      descripcion: "",
    },
  ];

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const giro = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? [0, 0] : [42, 0],
  );
  const escala = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? [1, 1] : [0.84, 1],
  );
  const fondoY = useTransform(
    scrollYProgress,
    [0, 1],
    reducir ? ["0%", "0%"] : ["-6%", "4%"],
  );

  // Anchos en escritorio: 4 + 3 + 3 + 2 = 12 columnas
  const anchos: Record<string, string> = {
    sede: "md:col-span-4",
    atencion: "md:col-span-3",
    servicios: "md:col-span-3",
    visitas: "md:col-span-2",
  };

  return (
    <section className="relative py-10 md:py-16 px-3 md:px-6">
      <div
        ref={ref}
        style={{ perspective: 1200 }}
        className="max-w-7xl mx-auto"
      >
        <motion.div
          style={{
            rotateX: giro,
            scale: escala,
            transformOrigin: "center bottom",
            transformStyle: "preserve-3d",
          }}
          className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-[#5FD3CF]/40 shadow-[0_40px_120px_-25px_rgba(37,182,185,0.45)] bg-[#000C2E]"
        >
          {/* Zona superior: el video es el protagonista */}
          <div className="relative min-h-[460px] sm:min-h-[560px] md:min-h-[660px] w-full overflow-hidden flex flex-col justify-between p-6 md:p-12">
            <motion.video
              style={{ y: fondoY }}
              className="pointer-events-none absolute -inset-y-[8%] inset-x-0 h-[116%] w-full object-cover object-center"
              autoPlay
              loop
              muted
              playsInline
              poster={POSTER_PATIO}
            >
              <source src="/videos/almacen-contenedores.mp4" type="video/mp4" />
            </motion.video>

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000C2E]/55 via-transparent to-[#011B54]/90"
              aria-hidden
            />

            <div className="relative z-20">
              <p className="text-[11px] font-bold tracking-[0.3em] text-[#5FD3CF] mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                COMERCIO SIN FRONTERAS
              </p>
              <h2 className="ada-titulo text-4xl sm:text-6xl md:text-7xl leading-[0.95] max-w-4xl text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                Tu carga,{" "}
                <span className="text-[#5FD3CF]">en las mejores manos</span>
              </h2>
            </div>

            <p className="relative z-20 text-white/95 max-w-xl text-sm sm:text-base drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Miles de contenedores se mueven cada día. Nosotros nos aseguramos
              de que el tuyo cumpla cada requisito y llegue a destino.
            </p>
          </div>

          {/* Zona inferior: franja sobria de datos de la empresa */}
          <div className="relative z-20 bg-[#011B54]">
            <div
              aria-hidden
              className="absolute inset-x-6 md:inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#5FD3CF]/60 to-transparent"
            />

            <div className="grid grid-cols-1 md:grid-cols-12 px-2 md:px-8">
              {indicadores.map((item, i) => {
                const Icono = item.icono;

                return (
                  <motion.div
                    key={item.id}
                    initial={reducir ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ delay: 0.08 * i, duration: 0.45 }}
                    className={`${anchos[item.id]} min-w-0 px-4 md:px-6 ${
                      item.principal ? "py-6 md:py-8" : "py-5 md:py-8"
                    } ${
                      i > 0
                        ? "border-t border-white/10 md:border-t-0 md:border-l"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`shrink-0 flex items-center justify-center rounded-full border text-[#5FD3CF] ${
                          item.principal
                            ? "h-14 w-14 border-[#5FD3CF]/50 bg-[#5FD3CF]/10"
                            : "h-10 w-10 border-white/15 bg-white/[0.03]"
                        }`}
                      >
                        <Icono
                          size={item.principal ? 26 : 18}
                          strokeWidth={1.6}
                        />
                      </div>

                      <div className="min-w-0">
                        {item.superior && (
                          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8FA8D6]">
                            {item.superior}
                          </span>
                        )}

                        <span
                          className={`ada-titulo block whitespace-nowrap leading-none tabular-nums ${
                            item.principal
                              ? "text-5xl md:text-6xl text-[#5FD3CF]"
                              : "text-3xl md:text-4xl text-white"
                          }`}
                        >
                          {item.tipo === "texto" ? (
                            item.valorTexto
                          ) : item.tipo === "visitas" ? (
                            visitas !== null ? (
                              <NumeroVisitas real={visitas} />
                            ) : (
                              "—"
                            )
                          ) : (
                            <Contador
                              hasta={item.numero}
                              sufijo={item.sufijo}
                            />
                          )}
                        </span>

                        <span
                          className={`mt-2 block leading-snug ${
                            item.principal
                              ? "text-base md:text-lg font-semibold text-white"
                              : item.tipo === "visitas"
                                ? "text-xs text-[#8FA8D6]"
                                : "text-sm font-medium text-white"
                          }`}
                        >
                          {item.etiqueta}
                        </span>

                        {item.descripcion && (
                          <span className="mt-0.5 block text-xs leading-snug text-[#8FA8D6]">
                            {item.descripcion}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
