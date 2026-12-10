/* ============================================================
   TEXTOS DE LA PÁGINA
   Menú, servicios, pasos del proceso, preguntas frecuentes, etc.
   Para cambiar lo que DICE la página, se edita aquí.
   ============================================================ */
import {
  FileText,
  Tags,
  ScanSearch,
  Headphones,
  PackageCheck,
  Send,
  FileCheck2,
  ClipboardCheck,
  Compass,
  Eye,
  HeartHandshake,
  Building2,
  Layers,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import { DEGRADADOS } from "./colores";
import { IMAGENES } from "./empresa";

// ---------- Menú de arriba ----------
export const MENU = [
  { id: "inicio", texto: "Inicio" },
  { id: "nosotros", texto: "Nosotros" },
  { id: "servicios", texto: "Servicios" },
  { id: "proceso", texto: "Proceso" },
  { id: "preguntas", texto: "Preguntas" },
  { id: "ubicacion", texto: "Ubicación" },
  { id: "contacto", texto: "Contacto" },
];

// ---------- Portada ----------
export const PALABRAS_QUE_CAMBIAN = ["importación", "exportación", "despacho", "póliza"];

export const VENTAJAS_PORTADA = [
  { icono: ShieldCheck, titulo: "Gestión responsable", detalle: "Cada operación" },
  { icono: Globe2, titulo: "Comercio exterior", detalle: "Import. y export." },
  { icono: FileCheck2, titulo: "Soporte documental", detalle: "Te orientamos" },
];

// ---------- Cintas que se mueven solas ----------
export const CINTA_1 = [
  "Importación",
  "Exportación",
  "Declaración de mercancías",
  "Clasificación arancelaria",
  "Inspección de mercancías",
];
export const CINTA_2 = [
  "Pólizas de importación",
  "Liberación de mercancías",
  "Asesoramiento técnico y logístico",
  "Atención personalizada",
  "Cochabamba · Bolivia",
];

// ---------- Nosotros (pestañas) ----------
export const PESTANAS_NOSOTROS = [
  {
    id: "mision",
    icono: Compass,
    titulo: "Misión",
    texto:
      "Brindar servicios de gestión aduanera con responsabilidad y claridad, acompañando cada operación de principio a fin.",
    etiquetas: ["Responsabilidad", "Claridad", "Acompañamiento"],
    degradado: DEGRADADOS.turquesaAzul,
  },
  {
    id: "vision",
    icono: Eye,
    titulo: "Visión",
    texto:
      "Consolidar relaciones de confianza y aportar al comercio exterior de nuestros clientes.",
    etiquetas: ["Confianza", "Crecimiento", "Comercio exterior"],
    degradado: DEGRADADOS.cieloAzul,
  },
  {
    id: "valores",
    icono: HeartHandshake,
    titulo: "Valores",
    texto: "Lo que guía nuestro trabajo todos los días, en cada trámite y con cada cliente.",
    etiquetas: ["Seguridad", "Transparencia", "Responsabilidad", "Atención personalizada"],
    degradado: DEGRADADOS.turquesaClaro,
  },
];

// ---------- Servicios ("Qué hacemos") ----------
// Se quitó el antiguo servicio 03 (Liquidación de Tributos) por pedido de la jefa.
// "destacado: true" hace que la tarjeta ocupe el doble de ancho en computadora.
export const SERVICIOS = [
  {
    icono: FileText,
    titulo: "Declaración de Mercancías de Importación",
    descripcion:
      "Elaboramos tu póliza de importación y gestionamos facturas, certificados de origen y toda la documentación de tu operación.",
    degradado: DEGRADADOS.turquesaAzul,
    brillo: "rgba(37,182,185,0.22)",
    destacado: true,
  },
  {
    icono: Tags,
    titulo: "Clasificación Arancelaria",
    descripcion: "Clasificamos tus mercancías correctamente según el arancel vigente.",
    degradado: DEGRADADOS.cieloAzul,
    brillo: "rgba(30,111,217,0.20)",
    destacado: false,
  },
  {
    icono: ScanSearch,
    titulo: "Inspección de Mercancías",
    descripcion: "Coordinamos las inspecciones físicas requeridas por la Aduana.",
    degradado: DEGRADADOS.turquesaClaro,
    brillo: "rgba(95,211,207,0.24)",
    destacado: false,
  },
  {
    icono: Headphones,
    titulo: "Asesoramiento Técnico y Logístico",
    descripcion:
      "Orientación sobre la normativa vigente y la logística de tu carga para evitar sanciones y demoras.",
    degradado: DEGRADADOS.azulMarino,
    brillo: "rgba(30,111,217,0.20)",
    destacado: false,
  },
  {
    icono: PackageCheck,
    titulo: "Liberación de Mercancías",
    descripcion: "Despacho desde almacenes aduaneros coordinando la nacionalización.",
    degradado: DEGRADADOS.turquesaAzul,
    brillo: "rgba(37,182,185,0.22)",
    destacado: false,
  },
];

// ---------- Cifras (dentro de la sección del puerto) ----------
export const CIFRAS = [
  { numero: 2, sufijo: "", texto: "Oficinas en Bolivia", icono: Building2 },
  { numero: SERVICIOS.length, sufijo: "", texto: "Servicios aduaneros", icono: Layers },
  { numero: 100, sufijo: "%", texto: "Atención personalizada", icono: HeartHandshake },
];

// ---------- Proceso (4 pasos) ----------
export const PASOS = [
  {
    icono: Send,
    titulo: "Nos cuentas tu operación",
    descripcion: "Qué importas o exportas, desde dónde y en qué plazo.",
    lista: ["Tipo de mercancía", "Origen y destino", "Plazo estimado"],
    degradado: DEGRADADOS.turquesaAzul,
  },
  {
    icono: FileCheck2,
    titulo: "Revisamos tu documentación",
    descripcion: "Verificamos facturas, certificados y clasificación arancelaria.",
    lista: ["Facturas y certificados", "Clasificación arancelaria", "Observaciones a tiempo"],
    degradado: DEGRADADOS.cieloAzul,
  },
  {
    icono: ClipboardCheck,
    titulo: "Elaboramos tu declaración",
    descripcion: "Preparamos la póliza y coordinamos las inspecciones, con seguimiento claro.",
    lista: ["Declaración de mercancías", "Presentación ante Aduana", "Coordinación de inspección"],
    degradado: DEGRADADOS.turquesaClaro,
  },
  {
    icono: PackageCheck,
    titulo: "Liberamos tu mercancía",
    descripcion: "Coordinamos el despacho para que llegue a tus manos.",
    lista: ["Despacho coordinado", "Nacionalización", "Entrega a tu operación"],
    degradado: DEGRADADOS.azulMarino,
  },
];

// ---------- Galería de fotos ----------
// "clases" define el tamaño en la cuadrícula (col-span-2 = doble de ancho)
export const GALERIA = [
  { foto: IMAGENES.barco, titulo: "Carga marítima", clases: "col-span-2 row-span-2" },
  { foto: IMAGENES.avion, titulo: "Carga aérea", clases: "" },
  { foto: IMAGENES.almacen, titulo: "Almacenes", clases: "" },
  { foto: IMAGENES.gruas, titulo: "Puertos y contenedores", clases: "col-span-2" },
];

// ---------- Preguntas frecuentes ----------
export const PREGUNTAS = [
  {
    pregunta: "¿Qué necesito para iniciar una operación?",
    respuesta:
      "Con contarnos qué mercancía es, su origen o destino y tu plazo, ya podemos orientarte. Luego te indicamos los documentos que corresponden a tu caso.",
  },
  {
    pregunta: "¿Atienden importaciones y exportaciones?",
    respuesta:
      "Sí. Gestionamos operaciones de importación y exportación: elaboración de la declaración de mercancías (póliza), clasificación arancelaria, inspección y liberación de mercancías.",
  },
  {
    pregunta: "¿Dónde están sus oficinas?",
    respuesta:
      "Estamos en Cochabamba (Av. América), Bolivia. Mira el mapa en la sección Ubicación o escríbenos por WhatsApp y te respondemos directamente.",
  },
  {
    pregunta: "¿Cómo puedo hacer seguimiento de mi trámite?",
    respuesta:
      "Te mantenemos informado en cada etapa del proceso para que siempre sepas en qué punto está tu operación.",
  },
];

// ---------- Botones rápidos del formulario de contacto ----------
export const SUGERENCIAS_CONTACTO = ["Importación", "Exportación", "Póliza", "Clasificación"];
