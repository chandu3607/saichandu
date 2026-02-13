"use client";

import React from "react";
import CardSwap, { Card } from "./CardSwap";

const projects = [
  {
    title: "Orbital Commerce",
    desc: "Composable storefront UI with motion-led product storytelling and rapid checkout flows.",
    stack: "Next.js · TypeScript · Stripe",
  },
  {
    title: "Signals Dashboard",
    desc: "Realtime analytics surface with dense data views, smart filters, and performance budgets.",
    stack: "React · D3 · WebSockets",
  },
  {
    title: "Studio CMS",
    desc: "Design system-powered content suite with role-based workflows and collaborative editing.",
    stack: "Next.js · Tailwind · Supabase",
  },
];

export default function Projects() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d12] py-28 text-white">
      <div className="absolute inset-0 radial-glow" />
      <div className="absolute inset-0 noise" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
            Projects
          </p>
          <h2 className="text-5xl font-heading leading-[0.95] md:text-6xl">
            Selected builds
            <span className="block text-white/50">with motion-first UI.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-mono uppercase tracking-[0.35em] text-white/55">
              What I Ship
            </p>
            <div className="mt-6 space-y-5">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="rounded-[18px] border border-white/10 bg-black/40 p-4"
                >
                  <h3 className="text-lg font-semibold text-white/90">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">{project.desc}</p>
                  <p className="mt-3 text-xs font-mono uppercase tracking-[0.3em] text-white/45">
                    {project.stack}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[560px] overflow-hidden rounded-[28px] border border-white/10 bg-black/40">
            <div className="absolute left-6 top-6 z-10 max-w-sm">
              <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
                Motion Stack
              </p>
              <h3 className="mt-3 text-3xl font-heading text-white">
                Project Snapshots
              </h3>
              <p className="mt-2 text-sm text-white/60">
                Rotating cards highlight recent work and the outcomes I focus on.
              </p>
            </div>

            <div className="relative h-[600px]">
              <CardSwap
                cardDistance={60}
                verticalDistance={70}
                delay={5000}
                pauseOnHover={false}
              >
                {projects.map((project) => (
                  <Card key={project.title} customClass="p-6 bg-[#0a0b0e]/90">
                    <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/60">
                      Case Study
                    </p>
                    <h4 className="mt-3 text-2xl font-heading text-white">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm text-white/70">
                      {project.desc}
                    </p>
                    <p className="mt-4 text-xs font-mono uppercase tracking-[0.3em] text-white/50">
                      {project.stack}
                    </p>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
