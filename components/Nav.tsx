"use client";

import { useEffect, useState } from "react";

const links = ["Home", "About", "Services", "Portfolio", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#100900]/90 shadow-[0_1px_12px_rgba(0,0,0,0.6)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[70px] items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1 text-lg font-bold tracking-tight">
            <span className="text-white">Syntyx</span>
            <span className="text-[#f9db9a]">Labs</span>
          </a>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#f9db9a] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="rounded-full border border-[#f9db9a] px-5 py-2 text-sm font-medium text-[#f9db9a] transition-all duration-200 hover:bg-[#f9db9a] hover:text-[#100900]"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
