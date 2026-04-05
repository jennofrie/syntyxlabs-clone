# Syntyx Labs

Marketing website for Syntyx Labs — an AI-driven software development company.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion, tsParticles (grab mode)
- **Language**: TypeScript 5
- **Font**: Inter (Google Fonts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx        # Root layout, Inter font, metadata
  page.tsx          # Page assembly
  globals.css       # Theme, animations, scrollbar
components/
  ParticleCanvas    # tsParticles constellation + grab interaction
  Nav               # Sticky nav with blur-on-scroll
  HeroSection       # Headline, code editor, radial glow
  AboutSection      # 3 feature cards with 3D tilt
  TechMarquee       # Infinite scrolling tech logos (SVG)
  ServicesSection   # 6 service cards
  PortfolioSection  # 3 portfolio preview cards
  ContactSection    # Contact form in glass card
  Footer            # 4-column footer with gradient accent
  FadeIn            # Framer Motion scroll reveal wrapper
  TiltCard          # 3D perspective tilt + mouse-follow glow
```

## Deployment

Deploy to Netlify:

```bash
npm run build
# Output: .next/
```

Or connect the repo to Netlify with build command `npm run build` and publish directory `.next`.

## License

MIT
