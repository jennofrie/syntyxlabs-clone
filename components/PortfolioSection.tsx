"use client";

import FadeIn from "./FadeIn";
import TiltCard from "./TiltCard";

/* ── Web App Dashboard Preview ── */
function WebAppPreview() {
  const bars = [60, 85, 45, 70, 90, 55];
  const gradients = [
    "linear-gradient(to top, #F9DB9A, #F67300)",
    "linear-gradient(to top, #AB59D7, #F9DB9A)",
  ];
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-lg bg-[#100900]/80 p-3">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-5">
        {[16.6, 33.2, 49.8, 66.4, 83].map((t) => (
          <div key={`h-${t}`} className="absolute left-0 right-0 border-t border-white" style={{ top: `${t}%` }} />
        ))}
        {[16.6, 33.2, 49.8, 66.4, 83].map((l) => (
          <div key={`v-${l}`} className="absolute top-0 bottom-0 border-l border-white" style={{ left: `${l}%` }} />
        ))}
      </div>

      {/* Header */}
      <div className="relative mb-3 flex items-center justify-between">
        <div className="flex gap-1">
          <div className="h-1.5 w-1.5 rounded-full bg-[#f9db9a]/60" />
          <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <div className="h-1.5 w-1.5 rounded-full bg-white/20" />
        </div>
        <span className="text-[8px] text-gray-500">Analytics</span>
      </div>

      {/* Stats row */}
      <div className="relative mb-3 flex gap-2">
        <div className="flex-1 rounded bg-white/5 p-1.5">
          <div className="text-[7px] text-gray-500">Revenue</div>
          <div className="text-xs font-bold text-[#f9db9a]">$124K</div>
        </div>
        <div className="flex-1 rounded bg-white/5 p-1.5">
          <div className="text-[7px] text-gray-500">Users</div>
          <div className="text-xs font-bold text-[#ab59d7]">8,420</div>
        </div>
        <div className="flex-1 rounded bg-white/5 p-1.5">
          <div className="text-[7px] text-gray-500">Growth</div>
          <div className="text-xs font-bold text-green-400">+23%</div>
        </div>
      </div>

      {/* Bar chart */}
      <div className="relative flex h-16 items-end justify-between gap-1.5 px-1">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t"
            style={{ background: gradients[i % 2], height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── AI Neural Network SVG Preview ── */
function AiPreview() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-lg bg-[#100900]/80">
      <svg viewBox="0 0 300 192" className="h-full w-full">
        <defs>
          <filter id="nn-glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="nn-ambient" cx="48%" cy="42%" r="45%">
            <stop offset="0%" stopColor="#AB59D7" stopOpacity="0.15" />
            <stop offset="60%" stopColor="#F9DB9A" stopOpacity="0.05" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Ambient glow */}
        <ellipse cx="148" cy="78" rx="85" ry="68" fill="url(#nn-ambient)" />

        {/* Orbital rings */}
        <ellipse cx="150" cy="76" fill="none" stroke="#F9DB9A" strokeWidth="1.2" rx="90" ry="75" strokeOpacity="0.07" />
        <ellipse cx="150" cy="76" fill="none" stroke="#AB59D7" strokeWidth="1.2" rx="65" ry="55" strokeOpacity="0.16" />
        <ellipse cx="150" cy="76" fill="none" stroke="#F67300" strokeWidth="1.2" rx="20" ry="20" strokeOpacity="0.3" />

        {/* Connection paths with dots */}
        {[
          { d: "M74,76 L18,76", c: "#AB59D7" },
          { d: "M80,58 L24,58", c: "#F9DB9A" },
          { d: "M85,115 L30,135", c: "#F67300" },
          { d: "M222,66 L278,66", c: "#F9DB9A" },
          { d: "M222,86 L282,86", c: "#AB59D7" },
          { d: "M218,110 L270,130", c: "#F67300" },
        ].map((p, i) => (
          <g key={i}>
            <path d={p.d} stroke={p.c} strokeWidth="1" strokeOpacity="0.3" fill="none" />
            <circle cx={p.d.split(" ")[1].split(",")[0].replace("L", "")} cy={p.d.split(",").pop()} r="2" fill={p.c} opacity="0.7" />
          </g>
        ))}

        {/* Core nodes */}
        {[
          { cx: 150, cy: 76, r: 8, c: "#F9DB9A" },
          { cx: 120, cy: 56, r: 4, c: "#AB59D7" },
          { cx: 180, cy: 56, r: 4, c: "#AB59D7" },
          { cx: 120, cy: 96, r: 4, c: "#F67300" },
          { cx: 180, cy: 96, r: 4, c: "#F67300" },
          { cx: 74, cy: 76, r: 5, c: "#AB59D7" },
          { cx: 222, cy: 76, r: 5, c: "#F9DB9A" },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill={n.c} opacity="0.8" filter="url(#nn-glow)" />
        ))}

        {/* Inner connections */}
        {[
          [120, 56, 150, 76], [180, 56, 150, 76],
          [120, 96, 150, 76], [180, 96, 150, 76],
          [74, 76, 120, 56], [74, 76, 120, 96],
          [222, 76, 180, 56], [222, 76, 180, 96],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={`l-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F9DB9A" strokeWidth="0.8" strokeOpacity="0.2" />
        ))}

        {/* LLM label */}
        <text x="150" y="145" textAnchor="middle" fill="#AB59D7" fontSize="11" fontWeight="600" fontFamily="monospace">LLM</text>
      </svg>
    </div>
  );
}

/* ── Mobile App Preview ── */
function MobilePreview() {
  return (
    <div className="flex h-48 items-center justify-center">
      <div className="relative rounded-[20px] border border-white/15 bg-[#1a1008] px-3 pt-2 pb-3 w-32 shadow-[0_0_30px_rgba(171,89,215,0.1)]">
        {/* Status bar */}
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[8px] text-white/30">9:41</span>
          <div className="flex gap-0.5">
            <div className="h-1 w-2 rounded-sm bg-white/20" />
            <div className="h-1 w-1.5 rounded-sm bg-white/20" />
            <div className="h-1 w-2.5 rounded-sm bg-white/20" />
          </div>
        </div>

        <div className="mb-2 text-center text-[10px] font-semibold text-white">My App</div>
        <div className="mb-1 text-center text-[7px] text-gray-500">Dashboard</div>

        {/* Stats grid */}
        <div className="mb-2 grid grid-cols-2 gap-1">
          {[
            { v: "128", l: "Tasks", c: "text-[#f9db9a]" },
            { v: "94%", l: "Score", c: "text-[#ab59d7]" },
            { v: "3.2K", l: "Views", c: "text-[#f9db9a]" },
            { v: "↑", l: "Active", c: "text-green-400" },
          ].map((s) => (
            <div key={s.l} className="rounded-lg bg-[#100900]/80 p-1.5 text-center border border-white/5">
              <div className={`text-[10px] font-bold ${s.c}`}>{s.v}</div>
              <div className="text-[7px] text-white/30">{s.l}</div>
            </div>
          ))}
        </div>

        {/* Mini activity bars */}
        <div className="mb-2 flex items-end gap-0.5 h-4 px-1">
          {[40, 70, 30, 55, 80, 45, 65, 35, 75, 50].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-sm bg-[#f9db9a]/30" style={{ height: `${h}%` }} />
          ))}
        </div>

        <div className="rounded-md bg-[#f9db9a] py-1 text-center text-[#100900] font-semibold text-[8px]">
          Continue
        </div>
      </div>
    </div>
  );
}

/* ── Main Section ── */
const projects = [
  {
    title: "Web Applications",
    description: "Full-stack web applications with rich dashboards, real-time data, and intuitive interfaces.",
    preview: <WebAppPreview />,
  },
  {
    title: "AI Solutions",
    description: "Machine learning models, intelligent automation, and data-driven insights.",
    preview: <AiPreview />,
  },
  {
    title: "Mobile Apps",
    description: "Cross-platform mobile applications with native performance and elegant design.",
    preview: <MobilePreview />,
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

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <FadeIn key={p.title} delay={0.1 + i * 0.1}>
              <TiltCard>
                <div className="mb-4">{p.preview}</div>
                <h3 className="mb-2 text-xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{p.description}</p>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
