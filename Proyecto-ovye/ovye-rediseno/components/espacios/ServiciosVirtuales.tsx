import { Headset, Mail, MapPinned, type LucideIcon } from "lucide-react";

import { serviciosVirtuales } from "@/data/espacios";

const iconos: LucideIcon[] = [MapPinned, Mail, Headset];

// Los 3 servicios mensuales de "Beneficios" en oficinas virtuales
export default function ServiciosVirtuales() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20">
      <h2 className="text-center text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">Beneficios</h2>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {serviciosVirtuales.map((s, i) => {
          const Icono = iconos[i];
          return (
            <div key={s.nombre} className="rounded-3xl border border-black/10 bg-white px-8 py-10 text-center transition duration-300 hover:-translate-y-1 hover:border-ovye-azul hover:shadow-lg">
              <Icono className="mx-auto size-14 text-ovye-azul" strokeWidth={1.3} />
              <h3 className="mt-5 text-xl font-semibold text-ovye-azul">{s.nombre}</h3>
              <p className="mt-3 text-ovye-gris">{s.detalle}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
