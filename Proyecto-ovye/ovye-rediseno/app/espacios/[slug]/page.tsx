import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { espacios, buscarEspacio } from "@/data/espacios";
import Encabezado from "@/components/espacios/Encabezado";
import Descripcion from "@/components/espacios/Descripcion";
import ServiciosVirtuales from "@/components/espacios/ServiciosVirtuales";
import Planes from "@/components/espacios/Planes";
import ContactoEspacio from "@/components/espacios/ContactoEspacio";
import Beneficios from "@/components/inicio/Beneficios";
import Sedes from "@/components/inicio/Sedes";
import Testimonios from "@/components/ui/Testimonios";

// Una sola plantilla para las 3 páginas: oficinas privadas, virtuales y salas de juntas
export function generateStaticParams() {
  return espacios.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/espacios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const espacio = buscarEspacio(slug);
  if (!espacio) return {};
  return { title: espacio.nombre, description: espacio.resumen };
}

export default async function PaginaEspacio({ params }: PageProps<"/espacios/[slug]">) {
  const { slug } = await params;
  const espacio = buscarEspacio(slug);
  if (!espacio) notFound();

  const esVirtual = slug === "oficinas-virtuales";

  return (
    <>
      <Encabezado nombre={espacio.nombre} resumen={espacio.resumen} imagenes={espacio.imagenes} />

      <Descripcion
        titulo={espacio.titulo}
        parrafos={espacio.descripcion}
        tituloLista={espacio.tituloIncluye}
        lista={espacio.incluye}
      />

      {/* Solo oficinas virtuales lleva sus 3 servicios y los planes */}
      {esVirtual && (
        <>
          <ServiciosVirtuales />
          <Planes />
        </>
      )}

      <Beneficios titulo={espacio.tituloRecursos} />
      <Testimonios />

      {/* En el sitio original, oficinas virtuales muestra las ubicaciones */}
      {esVirtual && <Sedes filtroInicial="virtuales" />}

      <ContactoEspacio titulo={espacio.tituloContacto} />
    </>
  );
}
