"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Instagram, Twitter } from "lucide-react";

type SocialIconProps = {
  Icon: React.ElementType;
  href: string;
  label: string;
};

const SocialIcon = ({ Icon, href, label }: SocialIconProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="group inline-flex items-center justify-center h-11 w-11 rounded-full border border-white/15 bg-white/5 backdrop-blur transition-all duration-300 hover:scale-110 hover:border-white/40"
  >
    <Icon className="h-4 w-4 text-white/70 transition-colors group-hover:text-white" />
  </a>
);

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [splineReady, setSplineReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const existing = document.querySelector(
      'script[src*="@splinetool/viewer"]'
    ) as HTMLScriptElement | null;
    if (existing) {
      if (customElements.get("spline-viewer")) {
        setSplineReady(true);
      } else {
        existing.addEventListener("load", () => setSplineReady(true), {
          once: true,
        });
      }
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.12.42/build/spline-viewer.js";
    script.onload = () => setSplineReady(true);
    document.head.appendChild(script);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050608] text-white">
      {splineReady && (
        <div
          className="absolute inset-0 z-999 translate-x-102.5" >
          <spline-viewer url="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" style={{ width: "100%", height: "100%", display: "block" }} />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 radial-glow" />
      <div className="pointer-events-none absolute inset-0 grid-fade" />
      <div className="absolute inset-0 noise" />
      <div className="absolute inset-0 scanlines" />

      <div className="pointer-events-none relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-16 pt-8">
        <nav
          className={`pointer-events-auto flex items-center justify-between transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-[#ff9a3c] shadow-[0_0_18px_rgba(255,154,60,0.7)]" />
            <p className="text-xs font-mono uppercase tracking-[0.45em] text-white/70">
              Sai Chandu
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.35em] text-white/60 md:flex">
              Open to Work
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <button className="group flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 transition hover:border-white/50 hover:bg-white/10">
              Say Hello
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </nav>

        <div className="mt-16 grid flex-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div
            className={`space-y-10 transition-all duration-1000 delay-150 ${
              isLoaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.6em] text-white/50">
                Frontend Engineer
              </p>
              <h1 className="text-6xl leading-[0.9] md:text-7xl lg:text-[8.5rem] font-heading">
                SAI
                <span className="text-outline block">CHANDU</span>
              </h1>
              <p className="max-w-xl text-base leading-[1.7] text-white/65 md:text-lg">
                I build cinematic, performance-first interfaces that feel engineered.
                Clear systems, expressive motion, and product-ready polish.
              </p>
            </div>

            <div className="pointer-events-auto flex flex-wrap items-center gap-4">
              <button className="group relative overflow-hidden rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-white/60">
                <span className="relative z-10">View Work</span>
                <span className="absolute inset-0 translate-y-full bg-white/20 transition-transform duration-300 group-hover:translate-y-0" />
              </button>
              <div className="flex items-center gap-3">
                <SocialIcon Icon={Linkedin} href="#" label="LinkedIn" />
                <SocialIcon Icon={Github} href="#" label="GitHub" />
                <SocialIcon Icon={Twitter} href="#" label="Twitter" />
                <SocialIcon Icon={Instagram} href="#" label="Instagram" />
              </div>
            </div>

            <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 glow-ring">
              <div className="flex w-[200%] items-center gap-6 text-xs font-mono uppercase tracking-[0.4em] text-white/50 marquee">
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Motion</span>
                <span>Design Systems</span>
                <span>WebGL</span>
                <span>Accessibility</span>
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Motion</span>
                <span>Design Systems</span>
                <span>WebGL</span>
                <span>Accessibility</span>
              </div>
            </div>
          </div>

          <div
            className={`relative min-h-140 overflow-hidden rounded-[36px] border border-white/10 bg-black/55 transition-all duration-1000 delay-300 lg:min-h-155 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#ff9a3c]/20 blur-3xl" />
            <div className="absolute -bottom-6 right-10 h-32 w-32 rounded-full bg-[#3cf0ff]/15 blur-3xl" />

            <div className="relative z-10 m-6 rounded-[28px] border border-white/15 bg-linear-to-br from-white/10 via-white/5 to-transparent p-6 backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.4em] text-white/50">
                    Live System
                  </p>
                  <h2 className="mt-2 text-3xl font-heading">Interface Atlas</h2>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.3em] text-white/60">
                  2026
                </span>
              </div>

              <div className="mt-8 grid gap-4">
                {[
                  ["Performance", "97 Lighthouse"],
                  ["Systems", "Scalable UI"],
                  ["Motion", "Native + CSS"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-3"
                  >
                    <span className="text-xs font-mono uppercase tracking-[0.35em] text-white/45">
                      {label}
                    </span>
                    <span className="text-sm font-semibold text-white/90">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-5">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.35em] text-white/50">
                    Focus
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white/80">
                    Product UI with cinematic feel
                  </p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 px-6 pb-6">
              {["Bangalore", "Remote"].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-xs font-mono uppercase tracking-[0.35em] text-white/60"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
