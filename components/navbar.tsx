"use client";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/50 px-5 py-4 backdrop-blur-xl">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-yellow-400/20 bg-black">
  <Image
    src="/icon.png"
    alt="BeeDot Development"
    fill
    priority
    className="object-cover"
  />
</div>

          <div>
            <p className="text-sm font-semibold tracking-tight">
              BeeDot
            </p>
            <p className="text-[9px] uppercase tracking-[0.28em] text-neutral-500">
              Development
            </p>
          </div>
        </a>

        {/* Desktop */}
        <nav className="hidden items-center gap-8 md:flex">
          {[
            ["Work", "#work"],
            ["Services", "#services"],
            ["About", "#about"],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-xs uppercase tracking-[0.18em] text-neutral-400 transition hover:text-white"
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-yellow-300 transition hover:bg-yellow-400/20"
          >
            Let's Talk
          </a>
        </nav>

        {/* Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 md:hidden"
          aria-label="Toggle navigation"
        >
          <span className="text-lg text-neutral-300">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <nav className="mx-auto mt-2 flex max-w-7xl flex-col gap-5 rounded-2xl border border-white/10 bg-black/90 p-6 backdrop-blur-xl md:hidden">
          {[
            ["Work", "#work"],
            ["Services", "#services"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ].map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-sm uppercase tracking-[0.2em] text-neutral-300"
            >
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}