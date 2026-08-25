export default function Dato({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-tinta/20 pb-3">
      <dt className="font-doc text-[11px] uppercase tracking-[0.2em] text-rojo-oscuro">
        {etiqueta}
      </dt>
      <dd className="mt-1 text-lg leading-snug">{children}</dd>
    </div>
  );
}
