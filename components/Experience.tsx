import React from "react";

const entries = [
  {
    type: "Experience",
    role: "Frontend Developer",
    period: "2022 — Present",
    summary:
      "Designing and maintaining large-scale frontend systems focused on performance, clarity, and long-term maintainability.",
    stack: "Angular · Next.js · TypeScript · Tailwind · Component Systems",
  },
  {
    type: "Experience",
    role: "Junior Frontend Engineer",
    period: "2020 — 2022",
    summary:
      "Built responsive interfaces and reusable UI components, strengthening layout fundamentals and accessibility-first habits.",
    stack: "HTML · CSS · JavaScript · Responsive Design",
  },
  {
    type: "Education",
    role: "Bachelor of Technology",
    period: "2018 — 2022",
    summary:
      "Formal computer science training with emphasis on software engineering, algorithms, and structured problem solving.",
    stack: "Computer Science & Engineering",
  },
];

export default function Experience() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d10] py-28 text-white">
      <div className="absolute inset-0 noise" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
            Education & Experience
          </p>
          <h2 className="text-5xl font-heading leading-[0.95] md:text-6xl">
            The timeline of
            <span className="block text-white/50">building systems.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-10">
          {entries.map((entry, index) => (
            <div
              key={`${entry.role}-${index}`}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-white/30"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ff9a3c]/10 blur-2xl" />
              </div>
              <div className="grid gap-6 md:grid-cols-[0.35fr_1fr]">
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/50">
                    {entry.type}
                  </p>
                  <p className="text-lg font-semibold text-white/90">
                    {entry.role}
                  </p>
                  <p className="text-sm text-white/45">{entry.period}</p>
                </div>
                <div>
                  <p className="text-base leading-[1.7] text-white/65">
                    {entry.summary}
                  </p>
                  <p className="mt-4 text-xs font-mono uppercase tracking-[0.35em] text-white/45">
                    {entry.stack}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
