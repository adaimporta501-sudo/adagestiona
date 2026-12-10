/* ============================================================
   PÁGINA PRINCIPAL
   Solo junta las secciones en orden. Para mover, quitar o
   agregar una sección, se hace aquí. El contenido de cada
   sección está en su propio archivo dentro de components/secciones
   ============================================================ */
import EfectosFondo from "@/components/efectos/EfectosFondo";
import BarraNavegacion from "@/components/secciones/BarraNavegacion";
import Portada from "@/components/secciones/Portada";
import CintasServicios from "@/components/secciones/CintasServicios";
import Nosotros from "@/components/secciones/Nosotros";
import PuertoGigante from "@/components/secciones/PuertoGigante";
import Servicios from "@/components/secciones/Servicios";
import Proceso from "@/components/secciones/Proceso";
import Galeria from "@/components/secciones/Galeria";
import Normativa from "@/components/secciones/Normativa";
import PreguntasFrecuentes from "@/components/secciones/PreguntasFrecuentes";
import Ubicacion from "@/components/secciones/Ubicacion";
import Contacto from "@/components/secciones/Contacto";
import PiePagina from "@/components/secciones/PiePagina";
import BotonWhatsApp from "@/components/secciones/BotonWhatsApp";

export default function Home() {
  return (
    <div className="bg-[#000C2E] min-h-screen text-white selection:bg-[#25B6B9] selection:text-[#011B54] overflow-x-hidden">
      <EfectosFondo />
      <BarraNavegacion />

      <main>
        <Portada />
        <CintasServicios />
        <Nosotros />
        <PuertoGigante />
        <Servicios />
        <Proceso />
        <Galeria />
        <Normativa />
        <PreguntasFrecuentes />
        <Ubicacion />
        <Contacto />
      </main>

      <PiePagina />
      <BotonWhatsApp />
    </div>
  );
}
