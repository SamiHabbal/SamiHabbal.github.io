import SectionHeading from "@/components/section-heading";
import { experience, leadership } from "@/lib/data";
import Image from "next/image";

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I've worked."
          intro="Two co-op terms spanning machine learning for security and test automation for financial software."
        />

        {/* Timeline */}
        <ol className="relative space-y-10 border-l border-white/10 pl-8 md:pl-10">
          {experience.map((job, i) => (
            <li key={job.company} className="relative" data-aos="fade-up" data-aos-delay={i * 100}>
              <span className="absolute -left-[38px] top-1.5 flex h-3 w-3 md:-left-[46px]">
                <span className="absolute inset-0 rounded-full bg-red-600 shadow-[0_0_12px_2px] shadow-red-600/60" />
              </span>
              <div className="rounded-2xl border border-white/10 bg-coal p-6 transition hover:border-red-600/40 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                  <span className="font-mono text-xs text-neutral-500">{job.dates}</span>
                </div>
                <p className="mt-1 text-sm text-blue-500">
                  {job.company} · <span className="text-neutral-500">{job.location}</span>
                </p>
                <ul className="mt-5 space-y-3 text-neutral-400">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-3 shrink-0 bg-blue-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="rounded-md bg-blue-600/10 px-2 py-1 font-mono text-xs text-blue-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Leadership */}
        <h3 className="mb-6 mt-20 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500" data-aos="fade-up">
          Leadership & Clubs
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {leadership.map((l, i) => (
            <div
              key={l.org}
              className="rounded-2xl border border-white/10 bg-coal p-6 transition hover:border-red-600/40"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <p className="font-mono text-xs text-neutral-500">{l.dates}</p>
              <h4 className="mt-2 font-semibold text-white">{l.org}</h4>
              <p className="text-sm text-blue-500">{l.title}</p>
              <p className="mt-3 text-sm text-neutral-400">{l.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {/* Left */}
          <Image
            src="/images/AIClub_Event.png"
            alt="AI Club LLM Event"
            width={800}
            height={500}
            className="mt-8 w-90 rounded-2xl border border-white/10 object-cover"
          />
          {/* Middle */}
          <Image
            src="/images/Jarvis_AI_Photo.png"
            alt="Toronto Tech Expo photo"
            width={800}
            height={500}
            className="mt-8 mx-auto w-90 rounded-2xl border border-white/10 object-cover"
          />
          {/* Right */}
          <Image
            src="/images/CIRC_Photo.jpg"
            alt="CIRC photo"
            width={800}
            height={500}
            className="mt-8 ml-auto w-90 rounded-2xl border border-white/10 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
