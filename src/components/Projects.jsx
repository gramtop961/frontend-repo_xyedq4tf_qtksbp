import React from 'react';
import { motion } from 'framer-motion';
import { Code, Sparkles, Globe, Cpu } from 'lucide-react';

const projects = [
  {
    title: 'Neon Commerce',
    description: 'Headless storefront with real‑time inventory and blazing-fast search.',
    icon: <Globe className="h-5 w-5" />,
    tech: ['Next.js', 'Edge Functions', 'ElasticSearch'],
  },
  {
    title: 'Motion Studio',
    description: 'A toolkit for micro‑interactions and scroll‑driven narratives.',
    icon: <Sparkles className="h-5 w-5" />,
    tech: ['Framer Motion', 'React', 'GSAP'],
  },
  {
    title: 'AI Ops Monitor',
    description: 'Self‑healing dashboards that predict and prevent outages.',
    icon: <Cpu className="h-5 w-5" />,
    tech: ['Python', 'FastAPI', 'Temporal'],
  },
  {
    title: 'Open Dev Kit',
    description: 'A library of accessible components and design tokens.',
    icon: <Code className="h-5 w-5" />,
    tech: ['TypeScript', 'Radix UI', 'Tailwind'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,rgba(129,140,248,0.15),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Selected Work</h2>
          <p className="mt-3 text-white/70">
            A snapshot of products and experiments. Every project focuses on clarity, performance, and polish.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/20 hover:bg-white/[0.05] transition"
            >
              <div className="flex items-center gap-3 text-white/90">
                <div className="grid place-items-center h-10 w-10 rounded-lg bg-white/10 text-indigo-300">
                  {p.icon}
                </div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
              </div>
              <p className="mt-3 text-sm text-white/70">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/70">
                    {t}
                  </span>
                ))}
              </div>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-500/20 blur-2xl opacity-0 group-hover:opacity-100"
                layoutId={`glow-${idx}`}
                transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
