import { profile } from "@/lib/data";

export default function Cta() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div
          className="relative overflow-hidden rounded-3xl border border-red-900/40 bg-coal text-center shadow-2xl shadow-blue-950/30"
          data-aos="zoom-y-out"
        >
          <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_bottom,black_20%,transparent_70%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" aria-hidden="true">
            <div className="h-56 w-[480px] rounded-full border-[20px] border-blue-600 blur-3xl" />
          </div>

          <div className="relative px-4 py-14 md:px-12 md:py-20">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-blue-500">05 — Contact</p>
            <h2 className="text-3xl font-bold text-white md:text-5xl">Let&apos;s build something.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-400">
              Whether it&apos;s a co-op role, a project, or just a good conversation, my inbox is open.
            </p>

            <div className="mx-auto mt-10 max-w-xs sm:flex sm:max-w-none sm:justify-center sm:gap-4">
              <a
                className="btn group mb-4 w-full bg-linear-to-t from-blue-700 to-red-600 bg-[length:100%_100%] bg-[bottom] text-white shadow-red-900/40 hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                href={`mailto:${profile.email}`}
              >
                <span className="relative inline-flex items-center">
                  Email me{" "}
                  <span className="ml-1 tracking-normal text-red-200 transition-transform group-hover:translate-x-0.5">
                    -&gt;
                  </span>
                </span>
              </a>
              <a
                className="btn mb-4 w-full border border-white/10 bg-white/5 text-neutral-200 shadow-none hover:bg-white/10 sm:mb-0 sm:w-auto"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="btn w-full border border-white/10 bg-white/5 text-neutral-200 shadow-none hover:bg-white/10 sm:w-auto"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
            <p className="mt-6 font-mono text-sm text-neutral-500">{profile.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
