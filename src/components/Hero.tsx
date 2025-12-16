

import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-slate-950 text-white min-h-screen"
    >
      {/* Decorative gradient background (pure tailwind CSS, no images) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
      >
        {/* Top-right glow */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
        {/* Bottom-left glow */}
        <div className="absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
        {/* Subtle grid effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[40px_40px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-start lg:justify-between lg:text-left">
          {/* Left content */}
          <div className="max-w-2xl">
            {/* Badge / pill */}
            <span className="mb-4 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium text-indigo-300">
              Trusted by modern product teams
            </span>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Build faster, smarter products with{" "}
              <span className="bg-linear-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                confidence
              </span>
            </h1>

            {/* Subheading */}
            <p className="mt-6 text-lg leading-relaxed text-slate-300">
              Our platform helps startups design, launch, and scale high-quality
              web applications with production-ready best practices.
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-indigo-500 to-fuchsia-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
                aria-label="Get started for free"
              >
                Get started for free
              </button>

              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white/90 transition-colors duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-slate-950"
                aria-label="View live demo"
              >
                View live demo
              </button>
            </div>
          </div>

          {/* Right side visual placeholder (no images, keeps hero clean & flexible) */}
          <div className="mt-16 w-full max-w-md lg:mt-0 lg:max-w-lg">
            {/* Abstract card to balance layout on desktop */}
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-xl bg-indigo-500/30 blur-2xl" />
              <div className="space-y-4">
                <div className="h-3 w-1/3 rounded bg-white/20" />
                <div className="h-4 w-full rounded bg-white/20" />
                <div className="h-4 w-5/6 rounded bg-white/20" />
                <div className="h-4 w-2/3 rounded bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
