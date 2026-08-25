import type { Metadata } from "next";
import { Archivo_Black, Spectral, Courier_Prime } from "next/font/google";
import SiteNav from "@/components/site-nav";
import "./globals.css";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

const spectral = Spectral({
  variable: "--font-spectral",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "A leftist tale",
    template: "%s | A leftist tale",
  },
  description:
    "Ejercicio práctico de entrevista: un archivo de personajes históricos de la izquierda política construido con Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivoBlack.variable} ${spectral.variable} ${courierPrime.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteNav />
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t-4 border-tinta bg-tinta py-6 text-papel">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-6 font-doc text-xs uppercase tracking-widest">
            <span aria-hidden className="icono icono-hoz h-5 w-6" />
            <span>A leftist tale — ejercicio de entrevista</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
