import type { Metadata } from "next";
import Link from "next/link";
import { characters, numeroFicha, vida } from "@/lib/characters";

export const metadata: Metadata = {
  title: "El archivo",
  description: `Índice de las ${characters.length} fichas de personajes históricos de la izquierda política.`,
};

export default function ArchivePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="bg-rojo text-papel">
        <div className="mx-auto w-full max-w-5xl px-6 pb-10 pt-12">
          <p className="font-doc text-xs uppercase tracking-[0.25em] text-oro">
            {characters.length} fichas · 1771 — presente
          </p>
          <h1 className="mt-4 font-display text-5xl uppercase leading-none tracking-tight sm:text-7xl">
            El archivo
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8">
            Pensadoras, líderes sindicales, revolucionarios y gobernantes de la
            izquierda política, ordenados como fichas de expediente. Abre
            cualquier ficha para consultar su historial.
          </p>
        </div>
      </section>
      <div aria-hidden className="h-8 w-full bg-rojo [clip-path:polygon(0_0,100%_0,0_100%)]" />

      <section className="mx-auto w-full max-w-5xl flex-1 px-6 pb-16 pt-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <li key={character.id}>
              <Link
                href={`/character/${character.id}`}
                className="group flex h-full flex-col gap-3 border-2 border-tinta bg-papel-hueso p-5 transition-colors hover:bg-rojo hover:text-papel focus-visible:bg-rojo focus-visible:text-papel"
              >
                <span className="font-doc text-[11px] uppercase tracking-[0.2em] text-rojo-oscuro group-hover:text-oro group-focus-visible:text-oro">
                  Ficha nº {numeroFicha(character.id)}
                </span>
                <span className="font-display text-lg uppercase leading-tight">
                  {character.nombre}
                </span>
                <span className="mt-auto flex flex-col gap-1 font-doc text-xs tracking-widest">
                  <span>{vida(character)}</span>
                  <span className="uppercase">
                    {character.corriente_ideologica[0]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
