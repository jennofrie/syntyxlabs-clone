"use client";

import { useEffect, useState, useMemo } from "react";

const CODE_FULL = `// Syntyx Labs — Intelligent Agent SDK
import { Agent } from '@syntyx/agents';
import { NeuralEngine } from '@syntyx/ai';

const agent = new Agent({
  name: 'syntyx-orchestrator',
  model: NeuralEngine.create({
    version: 'v4-turbo',
    reasoning: true,
  }),
  tools: ['search', 'analyze', 'deploy'],
});

async function execute(task: string) {
  const plan = await agent.plan(task);
  const result = await agent.run(plan);
  return result.insights;
}`;

function highlightLine(line: string): string {
  if (line.startsWith("//")) {
    return `<span class="text-gray-500">${esc(line)}</span>`;
  }
  return esc(line)
    .replace(
      /\b(import|from|const|async|function|return|new|true)\b/g,
      '<span style="color:#ab59d7">$1</span>'
    )
    .replace(
      /(&apos;[^&]*?&apos;|&#39;[^&]*?&#39;|'[^']*')/g,
      '<span style="color:#f9db9a">$1</span>'
    )
    .replace(
      /\b(Agent|NeuralEngine)\b/g,
      '<span style="color:#4ade80">$1</span>'
    )
    .replace(
      /\b(string)\b/g,
      '<span style="color:#38bdf8">$1</span>'
    );
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&apos;");
}

export default function HeroSection() {
  const [charCount, setCharCount] = useState(0);
  const totalChars = CODE_FULL.length;

  useEffect(() => {
    if (charCount >= totalChars) return;
    const speed = charCount < 10 ? 60 : 25; // slower start, then fast
    const timer = setTimeout(() => setCharCount((c) => c + 1), speed);
    return () => clearTimeout(timer);
  }, [charCount, totalChars]);

  const visibleCode = CODE_FULL.slice(0, charCount);
  const lines = visibleCode.split("\n");
  const totalLines = CODE_FULL.split("\n").length;

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Radial gradient ambient glow */}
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
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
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
        <div className="relative w-full max-h-[220px] lg:w-[540px] lg:shrink-0 lg:max-h-none overflow-hidden">
          <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1208]/80 shadow-[0_8px_60px_-12px_rgba(249,219,154,0.15)] backdrop-blur-sm">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2 sm:px-4 sm:py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f56] sm:h-3 sm:w-3" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e] sm:h-3 sm:w-3" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#27c93f] sm:h-3 sm:w-3" />
              </div>
              <span className="ml-2 text-xs text-gray-500">engine.ts</span>
            </div>

            {/* Code — character-by-character typing */}
            <div className="overflow-x-auto p-3 font-mono text-xs leading-5 sm:p-4 sm:text-sm sm:leading-6">
              <pre className="whitespace-pre">
                {Array.from({ length: totalLines }, (_, i) => {
                  const lineContent = lines[i] ?? "";
                  const isCurrentLine = i === lines.length - 1 && charCount < totalChars;
                  return (
                    <div key={i} className="flex">
                      <span className="mr-3 inline-block w-5 select-none text-right text-gray-600 sm:mr-4 sm:w-6">
                        {i + 1}
                      </span>
                      <span>
                        {i < lines.length ? (
                          <>
                            <span dangerouslySetInnerHTML={{ __html: highlightLine(lineContent) }} />
                            {isCurrentLine && (
                              <span className="animate-blink text-[#f9db9a]">▋</span>
                            )}
                          </>
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </pre>
            </div>
          </div>

          {/* Glow behind card */}
          <div className="absolute -inset-4 -z-10 rounded-2xl bg-[#ab59d7]/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}
