import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Dato from "@/components/dato";
import { characters, getCharacter, numeroFicha, vida } from "@/lib/characters";

export function generateStaticParams() {
  return characters.map((character) => ({ id: String(character.id) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/character/[id]">): Promise<Metadata> {
  const { id } = await params;
  const character = getCharacter(Number(id));
  if (!character) return { title: "Ficha no encontrada" };
  return {
    title: character.nombre,
    description: `Ficha nº ${numeroFicha(character.id)} del archivo: ${character.nombre} (${vida(character)}).`,
  };
}

export default async function CharacterPage({
  params,
}: PageProps<"/character/[id]">) {
  const { id } = await params;
  const character = getCharacter(Number(id));
  if (!character) notFound();

  const anterior = getCharacter(character.id - 1);
  const siguiente = getCharacter(character.id + 1);

  return (
    <article className="flex flex-1 flex-col">
      {/* Cabecera roja de la ficha */}
      <section className="bg-rojo text-papel">
        <div className="mx-auto w-full max-w-5xl px-6 pb-10 pt-12">
          <p className="font-doc text-xs uppercase tracking-[0.25em] text-oro">
            Ficha nº {numeroFicha(character.id)} / {numeroFicha(characters.length)}
          </p>
          <h1 className="mt-4 font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
            {character.nombre}
          </h1>
          <p className="mt-5 font-doc text-lg tracking-widest text-oro sm:text-xl">
            {vida(character)}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {character.corriente_ideologica.map((corriente) => (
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
            <Dato etiqueta="Nacionalidad">{character.nacionalidad}</Dato>
            <Dato etiqueta="Nacimiento">
              {character.ciudad_nacimiento} ({character.pais_nacimiento}),{" "}
              {character.anio_nacimiento}
            </Dato>
            <Dato etiqueta="Fallecimiento">
              {character.anio_fallecimiento ?? "—"}
            </Dato>
            <Dato etiqueta="Partidos y organizaciones">
              <ul className="mt-1 flex flex-col gap-2 text-base leading-snug">
                {character.partidos.map((partido) => (
                  <li key={partido} className="flex gap-2">
                    <span aria-hidden className="text-rojo">
                      ★
                    </span>
                    {partido}
                  </li>
                ))}
              </ul>
            </Dato>
          </dl>

          <div className="relative border-4 border-tinta bg-papel-hueso p-7 sm:p-9">
            <p className="absolute -top-4 left-6 bg-rojo px-3 py-1 font-doc text-xs uppercase tracking-[0.25em] text-papel">
              Evento destacado — {character.evento_destacado.tipo}
            </p>
            <p
              aria-hidden
              className="font-display text-7xl leading-none text-oro sm:text-8xl"
            >
              {character.evento_destacado.anio}
            </p>
            <h2 className="mt-3 font-display text-xl uppercase leading-tight sm:text-2xl">
              {character.evento_destacado.titulo}
            </h2>
            <p className="mt-4 text-lg leading-8">
              {character.evento_destacado.descripcion}
            </p>
          </div>
        </div>
      </section>

      {/* Paginador del archivo */}
      <nav
        aria-label="Navegación entre fichas"
        className="border-t-4 border-tinta"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-2 px-6">
          {anterior ? (
            <Link
              href={`/character/${anterior.id}`}
              className="group flex flex-col gap-1 border-r border-tinta/20 py-5 pr-4 transition-colors hover:bg-papel-hueso"
            >
              <span className="font-doc text-xs uppercase tracking-widest text-rojo-oscuro">
                ← Ficha anterior
              </span>
              <span className="font-display text-sm uppercase group-hover:text-rojo">
                {anterior.nombre}
              </span>
            </Link>
          ) : (
            <span aria-hidden className="border-r border-tinta/20" />
          )}
          {siguiente ? (
            <Link
              href={`/character/${siguiente.id}`}
              className="group flex flex-col items-end gap-1 py-5 pl-4 text-right transition-colors hover:bg-papel-hueso"
            >
              <span className="font-doc text-xs uppercase tracking-widest text-rojo-oscuro">
                Ficha siguiente →
              </span>
              <span className="font-display text-sm uppercase group-hover:text-rojo">
                {siguiente.nombre}
              </span>
            </Link>
          ) : (
            <span aria-hidden />
          )}
        </div>
      </nav>
    </article>
  );
}
