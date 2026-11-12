"use client";

import { useState } from "react";
import Logo from "./logo";
import { nav, profile } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/70 px-3 shadow-lg shadow-black/40 backdrop-blur-md">
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center gap-1 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-lg px-3 py-1.5 text-neutral-400 transition hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sm bg-red-600 text-white shadow-red-900/40 hover:bg-red-500"
            >
              Résumé
            </a>
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-300 hover:bg-white/5 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {open ? (
                  <path d="M4 4l10 10M14 4L4 14" />
                ) : (
                  <path d="M2.5 5h13M2.5 9h13M2.5 13h13" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            className="mt-2 rounded-2xl border border-white/10 bg-black/90 p-2 backdrop-blur-md md:hidden"
            aria-label="Mobile"
          >
            <ul className="flex flex-col text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-neutral-300 hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
