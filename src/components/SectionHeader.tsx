type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: Props) {
  const a = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-2xl ${a}`}>
      {eyebrow && (
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyanish-300">
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-silver-300 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
