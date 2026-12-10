/* Título grande que se repite en cada sección (etiqueta + título + subtítulo) */
import { Sparkles } from "lucide-react";
import Aparecer from "./Aparecer";

export default function TituloSeccion({
  etiqueta,
  titulo,
  resaltado,
  texto,
  fondoClaro = false,
}: {
  etiqueta: string;
  titulo: string;
  resaltado: string;
  texto?: string;
  fondoClaro?: boolean;
}) {
  return (
    <Aparecer className="text-center mb-10 md:mb-12">
      <span
        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase mb-4 border ${
          fondoClaro
            ? "bg-[#25B6B9]/15 text-[#137F84] border-[#25B6B9]/40"
            : "bg-[#25B6B9]/10 text-[#5FD3CF] border-[#25B6B9]/30"
        }`}
      >
        <Sparkles size={12} /> {etiqueta}
      </span>
      <h2 className="ada-titulo text-4xl sm:text-5xl md:text-6xl leading-[0.95]">
        {titulo}{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25B6B9] via-[#4FB3E8] to-[#1E6FD9]">
          {resaltado}
        </span>
      </h2>
      {texto && (
        <p
          className={`max-w-2xl mx-auto mt-3 text-sm sm:text-base ${
            fondoClaro ? "text-[#44567F]" : "text-[#A8BCE0]"
          }`}
        >
          {texto}
        </p>
      )}
    </Aparecer>
  );
}
