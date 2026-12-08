import { CircleCheck } from "lucide-react";

import { planes } from "@/data/planes";
import { sitio } from "@/data/sitio";

// Cada plan abre WhatsApp con el nombre del plan ya escrito,
// así el botón no repite el mismo destino que los demás
function linkPlan(plan: string) {
  const mensaje = `¡Hola! Quisiera recibir información del plan ${plan}`;
  return `https://wa.me/${sitio.whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;
}

export default function Planes() {
  return (
    <section className="bg-ovye-azul-claro">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold uppercase text-ovye-azul sm:text-5xl">
          Nuestros planes de Oficinas Virtuales
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {planes.map((p) => (
            <article
              key={p.nombre}
              className={`relative flex flex-col rounded-3xl bg-white p-7 ${p.destacado ? "ring-2 ring-ovye-azul shadow-lg" : "ring-1 ring-black/10"}`}
            >
              <h3 className="text-xl font-bold leading-tight text-ovye-azul">{p.nombre}</h3>
              {p.precio && <p className="mt-2 text-2xl font-bold text-ovye-negro">{p.precio}</p>}

              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.incluye.map((item) => (
                  <li key={item} className="flex gap-2 text-ovye-negro">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-ovye-verde-oscuro" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={linkPlan(p.nombre)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 rounded-lg px-5 py-3 text-center font-semibold transition ${
                  p.destacado ? "bg-ovye-azul text-white hover:bg-ovye-azul-oscuro" : "border border-ovye-azul text-ovye-azul hover:bg-ovye-azul-claro"
                }`}
              >
                Solicitar información
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
