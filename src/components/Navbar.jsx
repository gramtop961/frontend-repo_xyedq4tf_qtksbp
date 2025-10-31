import React from 'react';
import { Rocket, Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a href="#home" className="group inline-flex items-center gap-2">
          <div className="relative h-9 w-9 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-500 p-[2px]">
            <div className="h-full w-full rounded-full bg-black grid place-items-center group-hover:scale-95 transition-transform">
              <Rocket className="h-4 w-4 text-fuchsia-400" />
            </div>
          </div>
          <span className="text-sm font-semibold tracking-wide text-white/90">Dev Portfolio</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-white/70">
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 hover:border-white/20 hover:bg-white/5 transition"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>
        </nav>

        <div className="md:hidden">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm hover:border-white/20 hover:bg-white/5 transition">
            <Mail className="h-4 w-4" />
            <span>Say hi</span>
          </a>
        </div>
      </div>
    </header>
  );
}
