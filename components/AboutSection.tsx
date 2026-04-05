"use client";

import FadeIn from "./FadeIn";
import TiltCard from "./TiltCard";

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10 text-[#f9db9a]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-3m0-3v.01M12 6a6 6 0 016 6c0 1.66-.68 3.16-1.76 4.24L12 18l-4.24-1.76A6 6 0 0112 6z" />
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M9 9h.01M15 9h.01" />
      </svg>
    ),
    title: "AI-First Approach",
    description:
      "We integrate artificial intelligence into every solution, unlocking automation, predictive insights, and smarter decision-making for your business.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10 text-[#f9db9a]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "End-to-End Development",
    description:
      "From concept to deployment and beyond, we handle the full software development lifecycle so you can focus on what matters most — your business.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10 text-[#f9db9a]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
    title: "Scalable Solutions",
    description:
      "We build technology that grows with you — cloud-native architectures, modular design, and infrastructure that scales from startup to enterprise.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-12 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              About Us
            </h2>
            <div className="animate-shimmer mx-auto mt-4 h-0.5 w-16 rounded-full" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mx-auto mb-8 max-w-3xl text-center text-lg leading-relaxed text-gray-400 md:mb-16">
            Syntyx Labs is a forward-thinking software development company
            specializing in AI-driven solutions and custom software. We partner
            with businesses to transform ideas into powerful, scalable technology
            that drives growth and innovation.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={0.15 + i * 0.1}>
              <TiltCard>
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4">{f.icon}</div>
                  <h3 className="mb-2 text-xl font-semibold text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{f.description}</p>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
