

import React from "react";

const skills = [
    
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "MongoDB",
                "REST APIs",
              
]

const About: React.FC = () => {
  return (
    <section
      aria-labelledby="about-heading"
      className="
        relative overflow-hidden
        bg-slate-950 text-white
        py-20 sm:py-24 lg:py-32 min-h-screen
      "
    >
      {/* Background glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className="
            absolute -top-32 left-1/2
            h-56 w-56 sm:h-72 sm:w-72 lg:h-96 lg:w-96
            -translate-x-1/2
            rounded-full
            bg-fuchsia-500/20
            blur-3xl
          "
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className="
            grid gap-12
            lg:grid-cols-2
            items-center
          "
        >
          {/* Text Content */}
          <div>
            <h2
              id="about-heading"
              className="text-3xl font-extrabold tracking-tight
                         sm:text-4xl lg:text-5xl"
            >
              About me
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300">
              I’m a passionate full-stack developer focused on building
              modern, scalable, and accessible web applications.
              I enjoy turning complex ideas into clean, simple, and
              user-friendly experiences.
            </p>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              My approach is practical and growth-driven — I design with
              users in mind, write maintainable code, and always think
              about performance, accessibility, and real-world usage.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    rounded-full
                    border border-white/10
                    bg-white/5
                    px-4 py-1.5
                    text-sm text-slate-200
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Visual / Highlight Card */}
          <div className="relative">
            <div
              className="
                rounded-2xl
                border border-white/10
                bg-white/5
                p-8
                backdrop-blur-sm
              "
            >
              <h3 className="text-xl font-semibold text-white">
                What I care about
              </h3>

              <ul className="mt-6 space-y-4 text-slate-300">
                <li>✔ Clean & scalable architecture</li>
                <li>✔ Performance and accessibility</li>
                <li>✔ Real business value</li>
                <li>✔ Continuous learning & improvement</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


