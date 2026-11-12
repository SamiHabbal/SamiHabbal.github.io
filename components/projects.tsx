import SectionHeading from "@/components/section-heading";
import { profile, projects, type Project } from "@/lib/data";

function GitHubIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`fill-current ${className}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function FeaturedCard({ p, i }: { p: Project; i: number }) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-coal p-6 transition hover:-translate-y-1 hover:border-red-600/50 md:p-8"
      data-aos="fade-up"
      data-aos-delay={i * 100}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-red-600/0 blur-3xl transition group-hover:bg-red-600/25"
        aria-hidden="true"
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-red-500">0{i + 1}</span>
        <span className="font-mono text-xs text-neutral-500">{p.dates}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{p.name}</h3>
      <p className="mt-2 text-neutral-400">{p.blurb}</p>
      {p.points.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm text-neutral-400">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span className="text-red-500">›</span>
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {p.tags.map((t) => (
          <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-neutral-300">
            {t}
          </span>
        ))}
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-sm text-neutral-400 transition hover:text-red-400"
          >
            <GitHubIcon className="h-4 w-4" /> Code
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Things I've built."
          intro="From rover arms to hand-tracking assistants, projects that move between hardware and software."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <FeaturedCard key={p.name} p={p} i={i} />
          ))}
        </div>

        <h3 className="mb-6 mt-16 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500" data-aos="fade-up">
          More on GitHub
        </h3>
        <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-coal">
          {more.map((p) => (
            <a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 p-5 transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-white transition group-hover:text-blue-400">{p.name}</h4>
                <p className="text-sm text-neutral-500">{p.blurb}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-neutral-400">
                    {t}
                  </span>
                ))}
              </div>
              <span className="hidden text-neutral-600 transition group-hover:translate-x-0.5 group-hover:text-red-500 sm:block">
                -&gt;
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 text-center" data-aos="fade-up">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" /> See everything on GitHub -&gt;
          </a>
        </div>
      </div>
    </section>
  );
}
