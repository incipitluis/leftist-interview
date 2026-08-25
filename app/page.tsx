import Link from "next/link";
import { characters } from "@/lib/characters";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Cartel de portada */}
      <section className="relative overflow-hidden bg-rojo text-papel">
        <span
          aria-hidden
          className="icono icono-bandera pointer-events-none absolute -right-10 bottom-0 h-[115%] w-[300px] text-rojo-oscuro opacity-60 sm:right-6"
        />
        <div className="relative mx-auto w-full max-w-5xl px-6 pb-14 pt-16">
          <p className="font-doc text-xs uppercase tracking-[0.25em] text-oro">
            leftist-interview · ejercicio de entrevista
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">
            A leftist tale
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-9">
            Un archivo de personajes históricos de la izquierda política —
            pensadoras, líderes sindicales, revolucionarios — que sirve de base
            para un ejercicio práctico de entrevista sobre Next.js.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/character"
              className="border-2 border-papel bg-papel px-6 py-3 font-doc text-sm uppercase tracking-widest text-rojo transition-colors hover:bg-transparent hover:text-papel"
            >
              Consultar el archivo ({characters.length} fichas)
            </Link>
            <Link
              href="/credits"
              className="border-2 border-papel/70 px-6 py-3 font-doc text-sm uppercase tracking-widest transition-colors hover:bg-rojo-oscuro"
            >
              Créditos
            </Link>
          </div>
        </div>
      </section>
      <div aria-hidden className="h-8 w-full bg-rojo [clip-path:polygon(0_0,100%_0,0_100%)]" />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-14 px-6 pb-16 pt-8">
        <section className="grid gap-8 md:grid-cols-[5fr_7fr]">
          <h2 className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            Qué evaluamos
          </h2>
          <ul className="flex flex-col gap-4 text-lg leading-8">
            {[
              "Cómo te orientas en la estructura de un proyecto Next.js.",
              "Qué decisiones tomas y cómo usas la IA para tomarlas.",
              "Los prompts que escribes y cómo evalúas el código resultante.",
              "Cómo explicas y defiendes lo que has construido.",
            ].map((punto) => (
              <li key={punto} className="flex gap-3 border-b border-tinta/20 pb-4">
                <span aria-hidden className="text-rojo">
                  ★
                </span>
                {punto}
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-8 md:grid-cols-[5fr_7fr]">
          <h2 className="font-display text-2xl uppercase leading-tight sm:text-3xl">
            El ejercicio
          </h2>
          <div className="relative border-4 border-tinta bg-papel-hueso p-7 sm:p-9">
            <p className="absolute -top-4 left-6 bg-rojo px-3 py-1 font-doc text-xs uppercase tracking-[0.25em] text-papel">
              Enunciado
            </p>
            <p className="text-lg leading-8">
              Construye la página del archivo en la ruta{" "}
              <code className="bg-tinta/10 px-1.5 py-0.5 font-doc text-base">
                /character
              </code>
              : un índice con una card por cada personaje de{" "}
              <code className="bg-tinta/10 px-1.5 py-0.5 font-doc text-base">
                lib/leftist_characters.json
              </code>
              .
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-lg leading-8">
              {[
                "Cada card debe enlazar a la página de detalle del personaje (/character/[id]).",
                "El archivo debe poder filtrarse a partir de la información disponible en el JSON (corriente ideológica, país, época…).",
                "La página de detalle ya existe: úsala como referencia de estilo.",
              ].map((punto) => (
                <li key={punto} className="flex gap-3">
                  <span aria-hidden className="text-rojo">
                    ★
                  </span>
                  {punto}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
