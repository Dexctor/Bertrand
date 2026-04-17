export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pb-16 pt-32">
      {eyebrow && (
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-gris-500">
          {eyebrow}
        </p>
      )}
      <h1 className="type-display text-5xl leading-[1.05] sm:text-7xl">
        {title}
      </h1>
      {lead && (
        <p className="mt-6 max-w-2xl text-base text-gris-500">{lead}</p>
      )}
    </header>
  );
}
