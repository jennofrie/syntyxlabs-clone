"use client";

import FadeIn from "./FadeIn";
import TiltCard from "./TiltCard";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-12 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              Let&apos;s Build Something Together
            </h2>
            <div className="animate-shimmer mx-auto mt-4 h-0.5 w-16 rounded-full" />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mb-6 text-center md:mb-12">
            <a
              href="mailto:info@syntyxlabs.com"
              className="text-2xl font-semibold text-[#f9db9a] transition-all hover:underline"
            >
              info@syntyxlabs.com
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mx-auto max-w-2xl">
            <TiltCard>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col gap-5"
              >
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm text-gray-400">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-[#f9db9a]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm text-gray-400">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-[#f9db9a]"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1 block text-sm text-gray-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Tell us about your project"
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors focus:border-[#f9db9a]"
                  />
                </div>
                <button
                  type="submit"
                  className="mx-auto rounded-full bg-[#f9db9a] px-8 py-3 font-semibold text-[#100900] transition-shadow hover:shadow-[0_0_30px_rgba(249,219,154,0.3)]"
                >
                  Send Message
                </button>
              </form>
            </TiltCard>
          </div>
        </FadeIn>
      </div>

    </section>
  );
}
