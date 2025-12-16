

import React from "react";
import Link from "next/link";

const Contact: React.FC = () => {
  return (
    <section
      aria-labelledby="contact-heading"
      className="relative overflow-hidden
                 bg-slate-950 text-white
                 py-20 sm:py-24 lg:py-32"
    >
      {/* Background glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className="
            absolute left-1/2 top-1/2
            h-56 w-56 sm:h-72 sm:w-72 lg:h-96 lg:w-96
            -translate-x-1/2 -translate-y-1/2
            rounded-full bg-indigo-500/20 blur-3xl
          "
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="contact-heading"
            className="text-3xl font-extrabold tracking-tight
                       sm:text-4xl lg:text-5xl"
          >
            Let’s build something great
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Have an idea, project, or just want to connect?  
            Reach out directly — I’d love to collaborate.
          </p>
        </div>

        {/* Contact Cards */}
        <div
          className="
            mt-16 grid gap-6
            sm:grid-cols-2
            max-w-3xl mx-auto
          "
        >
          {/* WhatsApp */}
          <Link
            href="https://wa.me/918851816632"
            target="_blank"
            aria-label="Contact on WhatsApp"
            className="
              group flex flex-col items-center
              rounded-2xl border border-white/10
              bg-white/5 p-8
              transition
              hover:border-green-400/40
              hover:bg-white/10
            "
          >
            <span className="text-4xl">💬</span>
            <h3 className="mt-4 text-xl font-semibold text-white">
              WhatsApp
            </h3>
            <p className="mt-2 text-center text-sm text-slate-300">
              Quick discussions, project ideas, or instant questions.
            </p>
            <span className="mt-4 text-sm font-medium text-green-400">
              Chat now →
            </span>
          </Link>

          {/* GitHub */}
          <Link
            href="https://github.com/abhijeet8910"
            target="_blank"
            aria-label="Visit GitHub profile"
            className="
              group flex flex-col items-center
              rounded-2xl border border-white/10
              bg-white/5 p-8
              transition
              hover:border-indigo-400/40
              hover:bg-white/10
            "
          >
            <span className="text-4xl">💻</span>
            <h3 className="mt-4 text-xl font-semibold text-white">
              GitHub
            </h3>
            <p className="mt-2 text-center text-sm text-slate-300">
              Explore my projects, code quality, and contributions.
            </p>
            <span className="mt-4 text-sm font-medium text-indigo-400">
              View profile →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Contact;
