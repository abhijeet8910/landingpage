

"use client";

import Link from "next/link";
import React, { useState } from "react";
import Logo from "./ui/Logo";



const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <header>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className="fixed top-0 z-50 flex h-16 w-full items-center justify-between
                   bg-slate-950/90 px-6 text-white backdrop-blur-md"
      >
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide lg:pl-32 sm:pl-16">
          <Logo/>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden items-center space-x-10 pr-10 md:flex ">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                className="text-xl font-medium capitalize text-slate-200
                           transition-colors hover:text-indigo-400
                           focus:outline-none focus-visible:ring-2
                           focus-visible:ring-indigo-400"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="rounded-lg p-2 transition
                       hover:bg-white/10
                       focus:outline-none focus-visible:ring-2
                       focus-visible:ring-indigo-400"
          >
            {/* Simple icon  */}
            <span className="sr-only">Toggle menu</span>
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <ul
            id="mobile-menu"
            role="menu"
            className="absolute top-16 left-0 flex w-full flex-col
                       items-center space-y-6 bg-slate-950
                       py-6 text-slate-200 md:hidden"
          >
            {navItems.map((item) => (
              <li key={item.name} role="menuitem">
                <Link
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium capitalize
                             transition-colors hover:text-indigo-400
                             focus:outline-none focus-visible:ring-2
                             focus-visible:ring-indigo-400"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
