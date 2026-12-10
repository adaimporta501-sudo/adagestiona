/* ============================================================
   COLORES DE LA EMPRESA
   Sacados del logo y de los flyers de ADAGESTIONA:
   - Azul marino del fondo:  #011B54
   - Turquesa del logo:      #25B6B9
   Todo el sitio usa SOLO tonos azules y turquesas.

   OJO: en los componentes los colores están escritos tal cual
   (ej. "bg-[#011B54]") porque Tailwind necesita ver el texto
   completo de la clase. Si cambias un color, búscalo con
   Ctrl+Shift+F en todo el proyecto y reemplázalo.
   ============================================================ */

export const COLORES = {
  marino: "#011B54", // azul principal (fondo de los flyers)
  marinoProfundo: "#000C2E", // fondo general de la página (más oscuro)
  marinoMedio: "#04154A", // tarjetas y cajas sobre el fondo
  marinoClaro: "#0A2A6E", // bordes y detalles
  turquesa: "#25B6B9", // color del "ADA" del logo
  turquesaClaro: "#5FD3CF", // brillos y textos destacados
  azul: "#1E6FD9", // azul vivo para degradados
  textoSuave: "#A8BCE0", // texto secundario sobre fondo oscuro
};

// Degradados listos para usar con "bg-gradient-to-r" o "bg-gradient-to-br"
export const DEGRADADOS = {
  turquesaAzul: "from-[#25B6B9] to-[#1E6FD9]",
  azulMarino: "from-[#1E6FD9] to-[#0A2A8A]",
  turquesaClaro: "from-[#5FD3CF] to-[#25B6B9]",
  cieloAzul: "from-[#4FB3E8] to-[#1E4FBF]",
};
