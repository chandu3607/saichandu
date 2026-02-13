import React from "react";

export default function AboutMe() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d10] py-24 text-white">
      <div className="absolute inset-0 grid-fade opacity-20" />
      <div className="absolute inset-0 noise" />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-8">
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.35em] text-white/50">
            <span>About</span>
            <span className="h-px w-12 bg-white/20" />
            <span>01</span>
          </div>
          <h2 className="text-5xl font-heading leading-[0.95] md:text-6xl">
            Precision meets
            <span className="block text-white/50">emotive design.</span>
          </h2>
          <p className="max-w-xl text-base leading-[1.75] text-white/65">
            I translate complex product goals into structured interface systems.
            Every grid, motion curve, and typography decision is tuned for clarity
            and speed. I collaborate deeply with design and engineering to ship
            experiences that scale.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["5+ Years", "Frontend Experience"],
              ["Angular / Next", "Primary Stack"],
              ["Design Systems", "Component Architecture"],
              ["Location", "India"],
            ].map(([title, desc], i) => (
              <div
                key={title}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <span className="absolute right-4 top-4 text-[10px] font-mono uppercase tracking-[0.35em] text-white/35">
                  0{i + 1}
                </span>
                <p className="text-lg font-semibold text-white/90">{title}</p>
                <p className="text-sm text-white/45">{desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-[#ff9a3c]/20 blur-3xl" />
          <div className="absolute -bottom-12 right-10 h-48 w-48 rounded-full bg-[#3cf0ff]/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-4xl border border-white/15 bg-white/5 p-3">
            <div className="relative overflow-hidden rounded-[28px]">
              <img
                src="/about-me.JPG"
                alt="Sai Chandu"
                className="h-130 w-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
            </div>
            <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/60 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.35em] text-white/70">
              Profile
            </div>
            <div className="absolute bottom-6 left-6 max-w-xs rounded-2xl border border-white/15 bg-black/60 p-4 text-sm text-white/70 backdrop-blur">
              Building interfaces where motion is meaningful and hierarchy is
              undeniable.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
