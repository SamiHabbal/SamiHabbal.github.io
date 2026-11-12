export default function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
}: {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16" data-aos="fade-up">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-red-500">
        <span>{index}</span>
        <span className="h-px w-10 bg-red-600/60" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-neutral-400">{intro}</p>}
    </div>
  );
}
