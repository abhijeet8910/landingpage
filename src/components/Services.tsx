

import React from "react";

type ServiceItem = {
  title: string;
  description: string;
};

const services: ServiceItem[] = [
  {
    title: "Product Design",
    description:
      "Design clean, user-focused interfaces that convert visitors into customers.",
  },
  {
    title: "Web Development",
    description:
      "Build fast, scalable, and secure web applications using modern technologies.",
  },
  {
    title: "Performance & SEO",
    description:
      "Optimize speed, accessibility, and search visibility for real-world growth.",
  },
];

const Service: React.FC = () => {
  return (
    <section
      aria-labelledby="services-heading"
      className="
        relative overflow-hidden
        bg-slate-950 text-white
        py-20 sm:py-24 lg:py-32 min-h-screen
      "
    >
      {/* Background glow (SAFE for mobile now) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className="
            absolute left-1/2 -top-32
            h-56 w-56 sm:h-72 sm:w-72 lg:h-96 lg:w-96
            -translate-x-1/2
            rounded-full
            bg-indigo-500/20
            blur-3xl
          "
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="services-heading"
            className="text-3xl font-extrabold tracking-tight
                       sm:text-4xl lg:text-5xl"
          >
            Services built for modern startups
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Everything you need to design, build, and scale digital products
            with confidence.
          </p>
        </div>

        {/* Services Grid */}
        <ul
          role="list"
          className="
            mt-14 sm:mt-16
            grid grid-cols-1 gap-6
            sm:grid-cols-2 lg:grid-cols-3
          "
        >
          {services.map((service) => (
            <li
              key={service.title}
              className="
                flex flex-col
                rounded-2xl
                border border-white/10
                bg-white/5
                p-6 sm:p-8
                transition
                hover:border-indigo-400/40
                hover:bg-white/10
              "
            >
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Service;
