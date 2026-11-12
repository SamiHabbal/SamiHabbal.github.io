import Image from "next/image";
import { profile } from "@/lib/data";

function Avatar() {
  return (
    <div className="relative mx-auto h-28 w-28">
      <div className="absolute -inset-1 rounded-full bg-linear-to-tr from-blue-700 via-red-500 to-transparent opacity-80 blur-sm" />
      <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-2 border-black bg-neutral-900">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            width={224}
            height={224}
            className="h-full w-full object-cover object-[center_30%]"
            priority
          />
        ) : (
          <span className="font-mono text-3xl font-bold text-white">SH</span>
        )}
      </div>
    </div>
  );
}

export default function HeroHome() {
  return (
    <section className="relative">
      {/* Backdrop */}
      <div
        className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="h-[420px] w-[720px] rounded-full bg-blue-700/30 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-16 pt-32 md:pb-24 md:pt-44">
          <div className="pb-12 text-center md:pb-16">
            <div data-aos="zoom-y-out">
              <Avatar />
            </div>

            <div
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300"
              data-aos="zoom-y-out"
              data-aos-delay={100}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
              {profile.openTo}
            </div>

            <h1
              className="mt-6 text-5xl font-bold text-white md:text-7xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              Hi, I&apos;m{" "}
              <span className="bg-linear-to-r from-blue-500 to-red-700 bg-clip-text text-transparent">
                {profile.firstName}
              </span>
              .
            </h1>
            <p
              className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 sm:text-sm"
              data-aos="zoom-y-out"
              data-aos-delay={200}
            >
              {profile.role} · {profile.school}
            </p>

            <div className="mx-auto max-w-2xl">
              <p
                className="mb-10 mt-6 text-lg text-neutral-400"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                {profile.tagline}
              </p>
              <div
                className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                data-aos="zoom-y-out"
                data-aos-delay={450}
              >
                <a
                  className="btn group mb-4 w-full bg-linear-to-t from-blue-700 to-red-600 bg-[length:100%_100%] bg-[bottom] text-white shadow-red-900/40 hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                  href="#projects"
                >
                  <span className="relative inline-flex items-center">
                    See my work{" "}
                    <span className="ml-1 tracking-normal text-red-200 transition-transform group-hover:translate-x-0.5">
                      -&gt;
                    </span>
                  </span>
                </a>
                <a
                  className="btn w-full border border-white/10 bg-white/5 text-neutral-200 shadow-none hover:bg-white/10 sm:ml-4 sm:w-auto"
                  href="#contact"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <div
            className="mx-auto max-w-3xl"
            data-aos="zoom-y-out"
            data-aos-delay={600}
          >
            <div className="relative rounded-2xl border border-white/10 bg-coal px-5 py-4 shadow-2xl shadow-blue-950/40">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
                </div>
                <span className="font-mono text-[13px] text-neutral-500">
                  sami@guelph: ~
                </span>
                <span className="w-[42px]" />
              </div>
              <div className="min-h-[200px] overflow-x-auto font-mono text-[13px] leading-7 text-neutral-500 sm:text-sm [&>span]:opacity-0">
                <span className="animate-[code-1_12s_infinite] text-neutral-200">
                  <b className="font-normal text-red-500">$</b> whoami
                </span>
                <br />
                <span className="animate-[code-2_12s_infinite]">
                  Sami Habbal — Computer Engineering (Co-op), UofG &apos;28
                </span>
                <br />
                <span className="animate-[code-3_12s_infinite] text-neutral-200">
                  <b className="font-normal text-red-500">$</b> cat experience.log
                </span>
                <br />
                <span className="animate-[code-4_12s_infinite]">
                  QA Automation @ First National · SWE Intern @ AthenaGuard
                </span>
                <br />
                <span className="animate-[code-5_12s_infinite] text-neutral-200">
                  <b className="font-normal text-red-500">$</b> ls ./interests
                </span>
                <br />
                <span className="animate-[code-6_12s_infinite]">
                  machine-learning/ robotics/ cybersecurity/ writing/
                </span>
                <br />
                <b className="cursor font-normal text-red-500">$</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
