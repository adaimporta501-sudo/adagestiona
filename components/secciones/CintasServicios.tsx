/* ============================================================
   CINTAS QUE SE MUEVEN SOLAS (debajo de la portada)
   ============================================================ */
import { Anchor } from "lucide-react";
import { CINTA_1, CINTA_2 } from "../datos/contenido";

function Cinta({ textos, alReves = false }: { textos: string[]; alReves?: boolean }) {
  return (
    <div className="flex w-max gap-4 ada-cinta" style={{ animationDirection: alReves ? "reverse" : "normal" }}>
      {[...textos, ...textos, ...textos, ...textos].map((t, i) => (
        <span
          key={i}
          className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#011B54]/70 border border-[#25B6B9]/20 text-sm md:text-base font-semibold text-white/85 whitespace-nowrap"
        >
          <Anchor size={16} className={alReves ? "text-[#4FB3E8]" : "text-[#25B6B9]"} />
          {t}
        </span>
      ))}
    </div>
  );
}

export default function CintasServicios() {
  return (
    <div className="relative border-y border-[#25B6B9]/15 bg-gradient-to-r from-[#011B54] via-[#04245F] to-[#011B54] py-4 overflow-hidden space-y-3">
      <div className="absolute left-0 top-0 h-full w-16 md:w-28 bg-gradient-to-r from-[#000C2E] to-transparent z-10" />
      <div className="absolute right-0 top-0 h-full w-16 md:w-28 bg-gradient-to-l from-[#000C2E] to-transparent z-10" />
      <Cinta textos={CINTA_1} />
      <Cinta textos={CINTA_2} alReves />
    </div>
  );
}
