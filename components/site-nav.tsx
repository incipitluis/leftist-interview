"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const enlaces = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/character", etiqueta: "Archivo" },
  { href: "/credits", etiqueta: "Créditos" },
] as const;

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-4 border-tinta bg-rojo text-papel">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-3"
      >
        <Link href="/" className="flex items-center gap-3">
          <span aria-hidden className="icono icono-hoz h-7 w-8 shrink-0" />
          <span className="font-display text-sm uppercase tracking-[0.18em] sm:text-base">
            A leftist tale
          </span>
        </Link>
        <ul className="flex items-center gap-1 font-doc text-xs uppercase tracking-widest sm:gap-2 sm:text-sm">
          {enlaces.map(({ href, etiqueta }) => {
            const activo =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={activo ? "page" : undefined}
                  className={`inline-block px-2 py-1 transition-colors sm:px-3 ${
                    activo
                      ? "bg-tinta text-papel"
                      : "hover:bg-rojo-oscuro focus-visible:bg-rojo-oscuro"
                  }`}
                >
                  {etiqueta}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
