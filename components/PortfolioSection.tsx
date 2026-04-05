"use client";

import FadeIn from "./FadeIn";
import TiltCard from "./TiltCard";

const projects = [
  {
    tag: "Analytics",
    title: "Web Applications",
    description:
      "Full-stack web applications with rich dashboards, real-time data, and intuitive interfaces.",
    preview: (
      <div className="rounded-lg border border-white/10 bg-[#100900]/80 p-4 text-xs font-mono">
        <div className="mb-3 flex gap-4">
          <div className="rounded-md border border-[rgba(249,219,154,0.2)] bg-[rgba(249,219,154,0.05)] p-2">
            <p className="text-[#f9db9a]/50 text-[10px] mb-1">Revenue</p>
            <p className="text-[#f9db9a] font-bold">$124K</p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/5 p-2">
            <p className="text-white/30 text-[10px] mb-1">Users</p>
            <p className="text-white font-bold">8,420</p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/5 p-2">
            <p className="text-white/30 text-[10px] mb-1">Growth</p>
            <p className="text-emerald-400 font-bold">+23%</p>
          </div>
        </div>
        <div className="flex gap-1 items-end h-12">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-[#f9db9a]/30 to-[#f9db9a]/10"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    tag: "LLM",
    title: "AI Solutions",
    description:
      "Machine learning models, intelligent automation, and data-driven insights.",
    preview: (
      <div className="rounded-lg border border-white/10 bg-[#100900]/80 p-4 flex items-center justify-center min-h-[110px]">
        <div className="relative">
          {/* Neural net visualization */}
          <svg width="120" height="80" viewBox="0 0 120 80">
            {/* Connections */}
            {[[15,20,60,10],[15,40,60,30],[15,60,60,50],[15,20,60,50],[15,60,60,10],
              [60,10,105,20],[60,30,105,40],[60,50,105,60],[60,10,105,60],[60,50,105,20]].map(([x1,y1,x2,y2],i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                stroke="rgba(171,89,215,0.3)" strokeWidth="1" />
            ))}
            {/* Nodes */}
            {[[15,20],[15,40],[15,60],[60,10],[60,30],[60,50],[105,20],[105,40],[105,60]].map(([cx,cy],i) => (
              <circle key={i} cx={cx} cy={cy} r="5"
                fill="#1a1008" stroke={i % 2 === 0 ? "#ab59d7" : "#f9db9a"} strokeWidth="1.5" />
            ))}
          </svg>
          <span className="absolute -top-2 -right-2 text-[10px] font-bold text-[#ab59d7] bg-[#1a1008] px-1 rounded">LLM</span>
        </div>
      </div>
    ),
  },
  {
    tag: "Mobile",
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications with native performance and elegant design.",
    preview: (
      <div className="flex justify-center">
        <div className="rounded-2xl border border-white/15 bg-[#1a1008] p-3 w-28 text-[9px]">
          <div className="text-center text-white/30 mb-2">9:41</div>
          <div className="text-center font-semibold text-white text-[10px] mb-3">My App</div>
          <div className="grid grid-cols-2 gap-1 mb-3">
            {[["128","Users"],["94%","Score"],["3.2K","Views"],["↑","Active"]].map(([v,l]) => (
              <div key={l} className="rounded-lg bg-[#100900]/80 p-1.5 text-center border border-white/5">
                <div className="text-[#f9db9a] font-bold text-[10px]">{v}</div>
                <div className="text-white/30 text-[8px]">{l}</div>
              </div>
            ))}
          </div>
          <div className="rounded-md bg-[#f9db9a] py-1 text-center text-[#100900] font-semibold text-[9px]">
            Continue
          </div>
        </div>
      </div>
    ),
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative px-4 py-12 sm:px-6 md:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              What We Build
            </h2>
            <div className="animate-shimmer mx-auto mt-4 h-0.5 w-16 rounded-full" />
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
              Showcasing our capabilities across platforms
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <FadeIn key={p.title} delay={0.1 + i * 0.1}>
              <TiltCard>
                <div className="mb-4 inline-flex items-center rounded-full border border-[rgba(171,89,215,0.3)] bg-[rgba(171,89,215,0.1)] px-3 py-1 text-xs text-[#ab59d7]">
                  {p.tag}
                </div>
                <div className="mb-5">{p.preview}</div>
                <h3 className="mb-2 text-base font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{p.description}</p>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
