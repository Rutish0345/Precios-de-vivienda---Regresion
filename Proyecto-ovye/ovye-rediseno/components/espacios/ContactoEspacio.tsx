import Link from "next/link";
import { Clock } from "lucide-react";

import { sitio } from "@/data/sitio";

// Cierre de cada página de espacio: pregunta, horario y botón de contacto
export default function ContactoEspacio({ titulo }: { titulo: string }) {
  return (
    <section className="bg-ovye-azul text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <p className="font-semibold text-white/70">Contáctanos</p>
          <h2 className="mt-2 text-3xl font-bold uppercase leading-tight sm:text-4xl">{titulo}</h2>
          <Link href="/contacto" className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 font-semibold text-ovye-azul transition hover:bg-ovye-verde hover:text-white">
            Contáctanos
          </Link>
        </div>

        <div className="rounded-3xl bg-white/10 p-8">
          <p className="flex items-center gap-2 text-lg font-semibold">
            <Clock className="size-5" /> Horario
          </p>
          <ul className="mt-5 space-y-3">
            {sitio.horario.map((h) => (
              <li key={h.dias} className="flex justify-between border-b border-white/15 pb-3">
                <span>{h.dias}</span>
                <span className="font-semibold">{h.horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
