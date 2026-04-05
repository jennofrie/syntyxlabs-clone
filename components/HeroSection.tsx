"use client";

import { useEffect, useState } from "react";

const CODE_LINES = [
  "// Syntyx Labs — Intelligent Agent SDK",
  "import { Agent } from '@syntyx/agents';",
  "import { NeuralEngine } from '@syntyx/ai';",
  "",
  "const agent = new Agent({",
  "  name: 'syntyx-orchestrator',",
  "  model: NeuralEngine.create({",
  "    version: 'v4-turbo',",
  "    reasoning: true,",
  "  }),",
  "  tools: ['search', 'analyze', 'deploy'],",
  "});",
  "",
  "async function execute(task: string) {",
  "  const plan = await agent.plan(task);",
  "  const result = await agent.run(plan);",
  "  return result.insights;",
  "}",
  "",
];

function syntaxHighlight(line: string) {
  if (line.startsWith("//")) {
    return <span className="text-white/30">{line}</span>;
  }

  return (
    <span
      dangerouslySetInnerHTML={{
        __html: line
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(
            /\b(import|from|const|async|function|return|new|true)\b/g,
            '<span style="color:#ab59d7">$1</span>'
          )
          .replace(
            /('[^']*')/g,
            '<span style="color:#f9db9a">$1</span>'
          )
          .replace(
            /\b(Agent|NeuralEngine)\b/g,
            '<span style="color:#4ade80">$1</span>'
          )
          .replace(
            /\b(string)\b/g,
            '<span style="color:#38bdf8">$1</span>'
          )
          .replace(
            /(\{|\}|\(|\)|\[|\]|,|;|:)/g,
            '<span style="color:rgba(255,255,255,0.5)">$1</span>'
          ),
      }}
    />
  );
}

export default function HeroSection() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (visibleLines >= CODE_LINES.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((v) => v + 1);
    }, 120);
    return () => clearTimeout(timer);
  }, [visibleLines]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Radial gradient ambient glow — extracted from original */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(249, 219, 154, 0.18) 0%, transparent 55%), " +
            "radial-gradient(ellipse at 60% 60%, rgba(246, 115, 0, 0.08) 0%, transparent 50%), " +
            "radial-gradient(ellipse at 80% 30%, rgba(171, 89, 215, 0.06) 0%, transparent 40%)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-12">
        {/* Left — headline */}
        <div className="flex-1 shrink-0 text-center lg:text-left">
          {/* Badge */}
          <div className="mb-2 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-gray-300 lg:mb-3">
            Empowering Businesses with Technology
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            <span className="text-white">ENGINEERING THE</span>
            <br />
            <span className="text-white">FUTURE OF</span>
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ab59d7, #f9db9a 40%, #f67300)",
              }}
            >
              &#123; SOFTWARE &#125;
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-gray-400 lg:mx-0">
            We craft AI-driven software solutions that help businesses scale
            and innovate. From concept to deployment, we engineer technology
            that matters.
          </p>

          <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#f9db9a] px-6 py-3 font-semibold text-[#100900] shadow-[0_0_20px_rgba(249,219,154,0.2)] transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(249,219,154,0.4)]"
            >
              Get Started
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-white/30 px-6 py-3 text-white transition-colors duration-300 hover:border-[#f9db9a]"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Right — code editor */}
        <div className="relative flex-1 hidden lg:block">
          <div className="rounded-xl border border-white/10 bg-[#1a1008]/80 backdrop-blur-sm shadow-2xl overflow-hidden animate-glow">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#100900]/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-xs text-white/30 font-mono">
                engine.ts
              </span>
            </div>

            {/* Code content */}
            <div className="p-5 font-mono text-xs leading-6 min-h-[380px]">
              {CODE_LINES.slice(0, visibleLines).map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="select-none text-white/20 w-4 text-right shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-white/80">
                    {line === "" ? "\u00A0" : syntaxHighlight(line)}
                  </span>
                </div>
              ))}
              {visibleLines < CODE_LINES.length && (
                <div className="flex gap-4">
                  <span className="select-none text-white/20 w-4 text-right shrink-0">
                    {visibleLines + 1}
                  </span>
                  <span className="text-white/80">
                    <span className="animate-blink">▋</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Glow behind card */}
          <div className="absolute -inset-4 -z-10 rounded-2xl bg-[#ab59d7]/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
