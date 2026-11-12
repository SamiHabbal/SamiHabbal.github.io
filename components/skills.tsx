import SectionHeading from "@/components/section-heading";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading index="04" eyebrow="Skills" title="My toolbox." />

        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((g, i) => (
            <div
              key={g.group}
              className="rounded-2xl border border-white/10 bg-coal p-6"
              data-aos="fade-up"
              data-aos-delay={i * 75}
            >
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                <span className="h-2 w-2 rounded-sm bg-blue-600" />
                {g.group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-white/10 bg-black px-3 py-1.5 text-sm text-neutral-300 transition hover:border-red-600/60 hover:text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
