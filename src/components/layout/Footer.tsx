'use client';

import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '@/data/resume';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--bg-card-border)] bg-[var(--bg-secondary)] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display font-bold text-lg text-gradient">Kiran Nikam</p>
          <p className="text-sm text-[var(--text-muted)] mt-1">QA Automation Engineer · Mumbai, India</p>
        </div>

        <div className="flex items-center gap-4">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-accent hover:bg-[var(--accent-glow)] transition-all">
            <Github size={18} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-accent hover:bg-[var(--accent-glow)] transition-all">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-accent hover:bg-[var(--accent-glow)] transition-all">
            <Mail size={18} />
          </a>
        </div>

        <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5">
          © {year} Kiran Nikam · Built with <Heart size={12} className="text-red-400 fill-red-400" /> & Next.js
        </p>
      </div>
    </footer>
  );
}
