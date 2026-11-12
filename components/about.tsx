import SectionHeading from "@/components/section-heading";
import { about, education, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading index="01" eyebrow="About" title="A people person who ships code." />

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-lg text-neutral-400 lg:col-span-7" data-aos="fade-up">
            {about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {/* Education card */}
            <div className="!mt-10 rounded-2xl border border-white/10 bg-coal p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{education.school}</h3>
                <span className="font-mono text-xs text-neutral-500">{education.dates}</span>
              </div>
              <p className="mt-1 text-sm text-blue-500">{education.degree}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {education.coursework.map((c) => (
                  <span key={c} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-neutral-300">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start lg:col-span-5" data-aos="fade-up" data-aos-delay={150}>
            {stats.map((s) => (
              <div
                key={s.label}
                className="group rounded-2xl border border-white/10 bg-coal p-6 transition hover:border-red-600/50"
              >
                <div className="text-3xl font-bold text-white transition group-hover:text-red-500 md:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-neutral-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
