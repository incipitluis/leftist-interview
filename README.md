# leftist-interview — «A leftist tale»

Repositorio de apoyo para entrevistas técnicas a futuros/as interns. Contiene un proyecto [Next.js](https://nextjs.org) mínimo (App Router, TypeScript, Tailwind CSS) sobre el que el/la candidato/a realiza un ejercicio guiado durante la entrevista.

## Temática

Un **archivo de personajes históricos de la izquierda política**: pensadoras, líderes sindicales, revolucionarios, poetas… El ejercicio: construir la página del archivo en `/character` — una card por personaje del JSON, con enlace a su página de detalle y filtrado a partir de la información disponible (corriente ideológica, país, época…).

## Qué se evalúa

No buscamos que el/la candidato/a memorice APIs, sino observar:

- Si reconoce la estructura de un proyecto Next.js y se orienta en ella.
- Qué decisiones toma y cómo usa la IA como herramienta de trabajo.
- Qué prompts escribe y cómo evalúa después el código generado.
- Cómo explica y defiende lo que ha construido.

## Rutas

- `/` — portada: presentación del repo y enunciado del ejercicio.
- `/character` — **no existe: es la página que construye el/la candidato/a durante el ejercicio.**
- `/character/[id]` — ficha de cada personaje (ruta dinámica, prerenderizada con `generateStaticParams`); sirve de referencia de estilo.
- `/credits` — créditos, con formato de ficha del archivo.

## Estructura relevante

```
app/
  layout.tsx             # Layout raíz: fuentes, metadata, nav y footer
  page.tsx               # Portada: presentación del repo y del ejercicio
  globals.css            # Tokens de la identidad visual (Tailwind CSS v4)
  character/[id]/page.tsx# Ficha dinámica de personaje
  credits/page.tsx       # Créditos
components/site-nav.tsx  # Navegación principal (client component)
components/dato.tsx      # Par etiqueta/valor de las fichas
lib/leftist_characters.json  # Datos de los 46 personajes
lib/characters.ts        # Tipos y helpers de acceso a los datos
public/                  # SVG usados como máscaras de color e iconos
```

> Nota: existe una implementación de referencia de `/character` guardada en un stash de git (`git stash list`), por si el/la entrevistador/a quiere compararla o restaurarla tras la entrevista.

## Identidad visual

Estética de «archivo agitprop»: papel de cartel (`#f3ebdb`), rojo bandera (`#c0122c`), tinta y oro. Tipografías: Archivo Black (display), Spectral (cuerpo) y Courier Prime (metadatos de expediente). Los SVG negros de `public/` se tiñen vía `mask-image` + `currentColor`.

## Puesta en marcha

Requiere Node.js. Instala dependencias y arranca el servidor de desarrollo:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador. La página se recarga automáticamente al editar los archivos.

Otros scripts disponibles:

```bash
npm run build   # Compilación de producción
npm run start   # Servir la compilación de producción
```
