"use client";
/* ============================================================
   CONTACTO (datos + formulario)
   Por ahora el formulario envía la consulta por WhatsApp.
   Cuando tengan correo corporativo se puede conectar a un correo.
   ============================================================ */
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SUGERENCIAS_CONTACTO } from "../datos/contenido";
import {
  CORREO,
  TELEFONO,
  TELEFONO_VISIBLE,
  UBICACION,
  enlaceWhatsApp,
} from "../datos/empresa";
import { IconoWhatsApp } from "../iconos/IconosRedes";
import Aparecer from "../utilidades/Aparecer";

const DATOS = [
  { icono: Mail, titulo: "Correo", valor: CORREO, enlace: `mailto:${CORREO}` },
  {
    icono: Phone,
    titulo: "Teléfono",
    valor: TELEFONO_VISIBLE,
    enlace: `tel:+${TELEFONO}`,
  },
  {
    icono: MapPin,
    titulo: "Oficina",
    valor: `${UBICACION.direccionCorta} · Bolivia`,
    enlace: "#ubicacion",
  },
];

const estiloCampo =
  "w-full bg-[#000C2E]/80 border border-[#25B6B9]/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:border-[#25B6B9] focus:ring-2 focus:ring-[#25B6B9]/20 focus:outline-none transition-all";

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const alEnviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const texto = `Hola ADAGESTIONA, soy ${f.get("nombre")}.\n\n${mensaje}`;
    window.open(enlaceWhatsApp(texto), "_blank");
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
    form.reset();
    setMensaje("");
  };

  return (
    <section
      id="contacto"
      className="py-14 md:py-20 relative border-t border-[#25B6B9]/15 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#25B6B9]/15 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#1E6FD9]/15 blur-3xl rounded-full" />
      <div className="container mx-auto px-4 max-w-6xl relative">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          <Aparecer>
            <h2 className="ada-titulo text-5xl sm:text-6xl mb-3 leading-[0.95]">
              Hablemos de tu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25B6B9] to-[#4FB3E8]">
                operación
              </span>
            </h2>
            <p className="text-[#B5C5E6] mb-7">
              Tu próxima operación comienza con una conversación. Cuéntanos qué
              necesitas.
            </p>
            <div className="space-y-3">
              {DATOS.map((d) => (
                <a key={d.titulo} href={d.enlace} className="block">
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="flex gap-4 items-center p-3.5 rounded-2xl bg-[#011B54]/50 border border-[#25B6B9]/15 hover:border-[#25B6B9]/40 transition-colors"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-[#25B6B9] to-[#1E6FD9] flex items-center justify-center">
                      <d.icono className="text-white" size={22} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-xs text-[#A8BCE0]">
                        {d.titulo}
                      </h4>
                      <p className="font-medium break-words">{d.valor}</p>
                    </div>
                  </motion.div>
                </a>
              ))}
              <a
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden ada-brillo flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#25D366] text-white font-bold hover:scale-[1.02] transition-transform"
              >
                <IconoWhatsApp className="w-5 h-5" /> Escribir directo por
                WhatsApp
              </a>
            </div>
          </Aparecer>

          <Aparecer retraso={0.15}>
            <form
              onSubmit={alEnviar}
              className="bg-[#011B54]/60 border border-[#25B6B9]/25 rounded-3xl p-5 md:p-7 backdrop-blur-md space-y-4 shadow-2xl shadow-black/30"
            >
              <div>
                <label className="block text-sm text-[#A8BCE0] mb-1">
                  Nombre completo
                </label>
                <input
                  name="nombre"
                  required
                  type="text"
                  autoComplete="name"
                  className={estiloCampo}
                />
              </div>
              <div>
                <label className="block text-sm text-[#A8BCE0] mb-2">
                  ¿Qué necesitas? (toca para sugerir)
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {SUGERENCIAS_CONTACTO.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() =>
                        setMensaje((m) =>
                          m
                            ? m
                            : `Quisiera información sobre ${c.toLowerCase()}. `,
                        )
                      }
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 border border-white/10 hover:bg-[#25B6B9] hover:text-[#011B54] transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <textarea
                  name="mensaje"
                  required
                  rows={4}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntanos sobre tu operación…"
                  className={`${estiloCampo} resize-none`}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="relative overflow-hidden ada-brillo w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#25B6B9] to-[#1E6FD9] text-white font-bold py-4 rounded-xl"
              >
                {enviado ? (
                  <>
                    ¡Abriendo WhatsApp! <CheckCircle2 size={18} />
                  </>
                ) : (
                  <>
                    Enviar consulta <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </Aparecer>
        </div>
      </div>
    </section>
  );
}
