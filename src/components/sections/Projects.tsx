'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, CheckCircle, Wrench, Trophy, Target } from 'lucide-react';
import { experiences } from '@/data/resume';

const domainColors: Record<string, string> = {
  'Legal Tech / Enterprise SaaS': 'from-cyan-500/20 to-blue-600/20 border-cyan-400/20 text-cyan-400',
  'EdTech / Learning Management System': 'from-emerald-500/20 to-teal-600/20 border-emerald-400/20 text-emerald-400',
  'FinTech / US Stock Trading Platform': 'from-yellow-500/20 to-amber-600/20 border-yellow-400/20 text-yellow-400',
  'Mobile App / Journaling & Self-Expression': 'from-pink-500/20 to-rose-600/20 border-pink-400/20 text-pink-400',
};

export function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  const allProjects = experiences.flatMap((exp) =>
    exp.projects.map((p) => ({ ...p, company: exp.company, period: exp.period }))
  );

  return (
    <section id="projects" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="orb orb-emerald w-[350px] h-[350px] bottom-0 right-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// FEATURED WORK</p>
          <h2 className="section-title">Projects</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            Real-world projects spanning legal tech, fintech, edtech, and mobile domains.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {allProjects.map((proj, idx) => {
            const colorClass = domainColors[proj.domain] ?? 'from-slate-500/20 to-gray-600/20 border-slate-400/20 text-slate-400';
            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass rounded-2xl border border-[var(--bg-card-border)] overflow-hidden hover:border-accent/20 hover:shadow-glow-sm transition-all group"
              >
                {/* Project header */}
                <div className="p-6 border-b border-[var(--bg-card-border)]">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-accent transition-colors">
                        {proj.name}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">{proj.company} · {proj.period}</p>
                    </div>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="p-2 glass rounded-lg border border-[var(--bg-card-border)] text-[var(--text-muted)] hover:text-accent transition-all">
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                  <span className={`inline-flex px-3 py-1 text-xs rounded-full border bg-gradient-to-r font-mono ${colorClass}`}>
                    {proj.domain}
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">{proj.description}</p>
                </div>

                <div className="p-6 space-y-4">
                  {/* Testing approach */}
                  <div>
                    <p className="text-xs font-mono text-accent mb-2 tracking-wider flex items-center gap-1.5">
                      <Target size={11} /> TESTING APPROACH
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.testingApproach.map((t) => (
                        <span key={t} className="px-2 py-0.5 text-xs rounded bg-[var(--accent-glow)] text-accent border border-accent/20 font-mono">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Tools */}
                  <div>
                    <p className="text-xs font-mono text-[var(--text-muted)] mb-2 tracking-wider flex items-center gap-1.5">
                      <Wrench size={11} /> TOOLS USED
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tools.map((t) => (
                        <span key={t} className="px-2 py-0.5 text-xs rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--bg-card-border)] font-mono">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Key achievements */}
                  <div>
                    <p className="text-xs font-mono text-emerald-400 mb-2 tracking-wider flex items-center gap-1.5">
                      <Trophy size={11} /> KEY ACHIEVEMENTS
                    </p>
                    <ul className="space-y-1">
                      {proj.achievements.slice(0, 3).map((a, i) => (
                        <li key={i} className="text-xs text-[var(--text-secondary)] flex gap-2">
                          <CheckCircle size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
