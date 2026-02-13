import React from "react";
import Ballpit from "./Ballpit";

const core = [
  {
    title: "Interface Architecture",
    desc: "Scalable component systems, layout primitives, and design tokens.",
  },
  {
    title: "Motion & Micro-Interactions",
    desc: "Purposeful motion language for feedback, rhythm, and delight.",
  },
  {
    title: "Performance Engineering",
    desc: "Render budgets, bundle discipline, and optimized runtime UX.",
  },
  {
    title: "Product Collaboration",
    desc: "Design-dev handshake, prototyping, and implementation strategy.",
  },
];

const tools = [
  "Next.js",
  "Angular",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "Storybook",
  "Figma",
  "Vite",
  "CSS Architecture",
  "Accessibility",
  "API Integration",
  "Testing",
];

export default function Skills() {
  return (
    <section className="relative overflow-hidden bg-[#0a0b0e] py-28 text-white">
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute inset-0 noise" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
            Skill Stack
          </p>
          <h2 className="text-5xl font-heading leading-[0.95] md:text-6xl">
            A modular toolkit
            <span className="block text-white/50">for modern products.</span>
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-[32px] border border-white/10 bg-black/40 px-6 py-12 md:px-10">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
              Ballpit
            </p>
            <h3 className="text-4xl font-heading text-white md:text-5xl">
              Depth & Motion
            </h3>
            <p className="max-w-xl text-sm text-white/60">
              Soft physics spheres as a living backdrop for my stack.
            </p>
          </div>
          <div className="relative mt-8 h-[500px] w-full overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/5 via-transparent to-black/60">
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <div className="mx-auto max-w-md rounded-[20px] border border-white/15 bg-black/50 px-6 py-5 text-center backdrop-blur">
                <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/60">
                  Portfolio Focus
                </p>
                <h4 className="mt-3 text-2xl font-heading text-white">
                  Interactive Product Interfaces
                </h4>
                <p className="mt-2 text-sm text-white/70">
                  Frontend systems, motion design, and performance tuning for
                  modern web experiences.
                </p>
              </div>
            </div>
            <Ballpit
              count={100}
              gravity={0.2}
              friction={0.9975}
              wallBounce={0.95}
              followCursor={false}
              colors={[0xffa64d, 0x4dd2ff, 0xffffff]}
            />
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {core.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] border border-white/10 bg-white/5 p-5 transition hover:border-white/30"
              >
                <h3 className="text-lg font-semibold text-white/90">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.6] text-white/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-mono uppercase tracking-[0.35em] text-white/55">
                Toolbox
              </p>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.35em] text-white/60">
                Current
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-mono uppercase tracking-[0.25em] text-white/60"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
