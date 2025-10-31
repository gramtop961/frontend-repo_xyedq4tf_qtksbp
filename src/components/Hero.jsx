import React, { useRef } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function AlienShip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Map the full-page scroll to a playful UFO flight path
  const x = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-200, 100, 220, -80, -300]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [-120, -60, 20, -40, -160]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 15, -25]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.7, 0.85, 1], [0, 1, 1, 0.3, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.9]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-visible">
      <motion.div
        style={{ x, y, rotate, opacity, scale }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <svg width="80" height="80" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ufoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Saucer */}
          <ellipse cx="60" cy="60" rx="38" ry="14" fill="url(#ufoGrad)" filter="url(#glow)" opacity="0.95" />
          <ellipse cx="60" cy="60" rx="42" ry="4" fill="#000" opacity="0.35" />
          {/* Dome */}
          <ellipse cx="60" cy="50" rx="16" ry="10" fill="#cffafe" opacity="0.9" />
          {/* Lights */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const cx = 60 + Math.cos(angle) * 28;
            const cy = 60 + Math.sin(angle) * 10;
            return <circle key={i} cx={cx} cy={cy} r="2.2" fill="#fde68a" />;
          })}
          {/* Beam */}
          <path d="M48 74 L72 74 L92 120 L28 120 Z" fill="url(#ufoGrad)" opacity="0.15" />
        </svg>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative h-[90vh] w-full">
      {/* Spline scene */}
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/EF7JOSsHLk16Tlw9/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Subtle gradient overlays that won't block interaction */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Available for freelance work
          </div>
          <h1 className="mt-6 text-4xl sm:text-6xl font-semibold tracking-tight">
            Building delightful, interactive experiences for the modern web
          </h1>
          <p className="mt-4 text-white/70 text-lg">
            I craft immersive interfaces, performant systems, and animations that tell a story. Scroll to explore.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-white/90 transition">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold hover:border-white/30 hover:bg-white/5 transition">
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Alien ship animation overlay */}
      <AlienShip />
    </section>
  );
}
