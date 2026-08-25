import type { Metadata } from "next";
import Link from "next/link";
import Dato from "@/components/dato";

export const metadata: Metadata = {
  title: "Créditos",
  description:
    "Ficha del autor del repositorio: Luis Periáñez Llorente, Chief Technology Officer en Enso Coliving.",
};

const corrientes = ["Colivingismo", "Tecno-optimismo", "Reciclaje militante"];

export default function CreditsPage() {
  return (
    <article className="flex flex-1 flex-col">
      {/* Cabecera roja de la ficha */}
      <section className="bg-rojo text-papel">
        <div className="mx-auto w-full max-w-5xl px-6 pb-10 pt-12">
          <p className="font-doc text-xs uppercase tracking-[0.25em] text-oro">
            Ficha nº 000 / créditos · 25 de agosto de 2026
          </p>
          <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            Luis Periáñez Llorente
          </h1>
          <p className="mt-5 font-doc text-lg tracking-widest text-oro sm:text-xl">
            Chief Technology Officer en Enso Coliving
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {corrientes.map((corriente) => (
              <li
                key={corriente}
                className="border border-papel/70 px-3 py-1 font-doc text-xs uppercase tracking-widest"
              >
                {corriente}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Corte diagonal constructivista */}
      <div aria-hidden className="h-8 w-full bg-rojo [clip-path:polygon(0_0,100%_0,0_100%)]" />

      {/* Cuerpo del expediente */}
      <section className="relative mx-auto w-full max-w-5xl flex-1 px-6 pb-16 pt-8">
        <span
          aria-hidden
          className="icono icono-bandera pointer-events-none absolute -right-8 top-4 h-[420px] w-[260px] text-tinta opacity-[0.06]"
        />
        <div className="relative grid gap-12 md:grid-cols-[5fr_7fr]">
          <dl className="flex flex-col gap-5">
            <Dato etiqueta="Nacionalidad">España</Dato>
            <Dato etiqueta="Nacimiento">Badajoz (España), 1995</Dato>
            <Dato etiqueta="Fallecimiento">—</Dato>
            <Dato etiqueta="Partidos y organizaciones">
              <ul className="mt-1 flex flex-col gap-2 text-base leading-snug">
                <li className="flex gap-2">
                  <span aria-hidden className="text-rojo">
                    ★
                  </span>
                  Enso Coliving
                </li>
              </ul>
            </Dato>
          </dl>

          <div className="relative border-4 border-tinta bg-papel-hueso p-7 sm:p-9">
            <p className="absolute -top-4 left-6 bg-rojo px-3 py-1 font-doc text-xs uppercase tracking-[0.25em] text-papel">
              Evento destacado — Gesto cívico
            </p>
            <p
              aria-hidden
              className="font-display text-7xl leading-none text-oro sm:text-8xl"
            >
              24/7
            </p>
            <h2 className="mt-3 font-display text-xl uppercase leading-tight sm:text-2xl">
              Siempre tira el plástico en el contenedor amarillo
            </h2>
            <p className="mt-4 text-lg leading-8">
              Testigos confirman que ni un solo envase ha acabado en el
              contenedor equivocado desde 1995. La revolución también se libra
              en el cuarto de la basura.
            </p>
          </div>
        </div>
      </section>

      {/* Paginador de la ficha */}
      <nav aria-label="Navegación de créditos" className="border-t-4 border-tinta">
        <div className="mx-auto grid w-full max-w-5xl grid-cols-2 px-6">
          <Link
            href="/"
            className="group flex flex-col gap-1 border-r border-tinta/20 py-5 pr-4 transition-colors hover:bg-papel-hueso"
          >
            <span className="font-doc text-xs uppercase tracking-widest text-rojo-oscuro">
              ← Volver
            </span>
            <span className="font-display text-sm uppercase group-hover:text-rojo">
              Inicio
            </span>
          </Link>
          <Link
            href="/character"
            className="group flex flex-col items-end gap-1 py-5 pl-4 text-right transition-colors hover:bg-papel-hueso"
          >
            <span className="font-doc text-xs uppercase tracking-widest text-rojo-oscuro">
              Consultar →
            </span>
            <span className="font-display text-sm uppercase group-hover:text-rojo">
              El archivo
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
