/* ============================================================
   DATOS DE LA EMPRESA
   Aquí se cambian teléfono, correo, redes, dirección, horarios
   e imágenes. Si algo cambia en la empresa, se edita SOLO aquí.
   ============================================================ */

export const NOMBRE_EMPRESA = "ADAGESTIONA GROUP S.R.L.";
export const LEMA = "Tu seguridad, nuestra prioridad";
export const SUBTITULO = "Agencia Despachante de Aduana";

// Logo que está en /public/images/icon.jpeg
export const LOGO = "/images/icon.jpeg";

// Teléfono sin "+" ni espacios (para WhatsApp)
export const TELEFONO = "59176932372";
export const TELEFONO_VISIBLE = "+591 76932372";

// TODO: cuando tengan el correo corporativo (ej. contacto@adagestiona.com) se cambia aquí
export const CORREO = "gerencia@adagestiona.com";

export const enlaceWhatsApp = (
  mensaje = "Hola ADAGESTIONA, quisiera información sobre una operación de comercio exterior.",
) => `https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`;

// TODO: poner los links reales de Facebook e Instagram
export const REDES = {
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
};

// Página oficial de la Aduana Nacional de Bolivia (circulares y normativa)
// TODO: si encuentran la página exacta de circulares, pegar ese link aquí
export const ADUANA_NACIONAL = "https://www.aduana.gob.bo/NOR_circulares";

// Ubicación de la oficina en Cochabamba
const LAT = -17.3728982;
const LNG = -66.1505348;

export const UBICACION = {
  ciudad: "Cochabamba",
  direccion: "Torre América Norte, Av. América, Cochabamba, Bolivia",
  direccionCorta: "Torre América Norte, Av. América",
  enlaceMapa:
    "https://www.google.com/maps/place/Torre+Am%C3%A9rica+Norte/@-17.3731469,-66.1507825,18.75z/data=!4m6!3m5!1s0x93e3754f9934dbfb:0xd594f7fcbb987373!8m2!3d-17.3728982!4d-66.1505348!16s%2Fg%2F11h51cdc9z?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
  comoLlegar: `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`,
  mapaIncrustado: `https://www.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`,
};

// Horarios (hora de Bolivia). "desde" y "hasta" en minutos desde las 00:00
// TODO: confirmar horarios reales con la empresa
export const HORARIOS = [
  {
    etiqueta: "Lunes a Viernes",
    texto: "08:30 – 18:30",
    dias: [1, 2, 3, 4, 5],
    desde: 8 * 60 + 30,
    hasta: 18 * 60 + 30,
  },
  { etiqueta: "Sábados", texto: "Cerrado", dias: [6], desde: 0, hasta: 0 },
  { etiqueta: "Domingos y feriados", texto: "Cerrado", dias: [0], desde: 0, hasta: 0 },
];

// IMÁGENES: puertos y contenedores (lo que pidió la jefa).
// Las que empiezan con "/images/" están en la carpeta public/images del proyecto.
// Las de Unsplash se pueden cambiar por fotos propias cuando las tengan.
const unsplash = (id: string, ancho = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${ancho}&q=80`;

export const IMAGENES = {
  portada: unsplash("photo-1494412519320-aa613dfb7738", 2200), // puerto lleno de contenedores
  patioGigante: unsplash("photo-1578575437130-527eed3abbec", 2000), // patio de contenedores desde arriba
  gruas: unsplash("photo-1494412574643-ff11b0a5c1c3", 1400), // grúas y barco en el puerto
  almacen: unsplash("photo-1586528116311-ad8dd3c8310d", 1000),
  avion: unsplash("photo-1436491865332-7a61a109cc05", 1000),
  pasillo: "/images/contenedores-pasillo.jpg", // del flyer "Expertos en gestión aduanera"
  barco: "/images/barco-contenedores.jpg", // del flyer "Importaciones / Exportaciones"
};
