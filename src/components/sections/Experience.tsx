'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle, Wrench, Trophy } from 'lucide-react';
import { experiences } from '@/data/resume';
import { cn } from '@/lib/utils';

export function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set(['notice-management']));

  const toggle = (id: string) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section id="experience" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="orb orb-cyan w-[350px] h-[350px] bottom-0 left-0 opacity-40" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// CAREER JOURNEY</p>
          <h2 className="section-title">Work Experience</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            4+ years of building quality at scale across legal tech, fintech, and edtech domains.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 sm:left-8 top-0 bottom-0 w-px timeline-line" />

          <div className="space-y-12">
            {experiences.map((exp, expIdx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: expIdx * 0.15 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-2.5 sm:left-5 top-1 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-glow-sm border-2 border-[var(--bg-secondary)] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Company header */}
                <div className="glass rounded-2xl p-5 border border-[var(--bg-card-border)] mb-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={16} className="text-accent" />
                        <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">{exp.company}</h3>
                      </div>
                      <p className="text-accent font-medium mb-2">{exp.role}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-[var(--text-muted)]">
                        <span className="flex items-center gap-1"><Calendar size={12} />{exp.period}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} />{exp.location}</span>
                      </div>
                    </div>
                    <span className={cn(
                      'px-3 py-1 text-xs rounded-full font-mono border',
                      expIdx === 0
                        ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/30'
                        : 'bg-[var(--accent-glow)] text-accent border-accent/20'
                    )}>
                      {expIdx === 0 ? '● Current' : '✓ Completed'}
                    </span>
                  </div>
                </div>

                {/* Projects */}
                <div className="space-y-3 ml-2">
                  {exp.projects.map((proj) => (
                    <div key={proj.id} className="glass rounded-xl border border-[var(--bg-card-border)] overflow-hidden">
                      {/* Project header */}
                      <button
                        onClick={() => toggle(proj.id)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--accent-glow)] transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="w-2 h-2 rounded-full bg-accent" />
                            <span className="font-display font-semibold text-[var(--text-primary)]">{proj.name}</span>
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded bg-[var(--accent-glow)] text-accent border border-accent/20 font-mono">{proj.domain}</span>
                        </div>
                        {expandedProjects.has(proj.id) ? <ChevronUp size={16} className="text-[var(--text-muted)]" /> : <ChevronDown size={16} className="text-[var(--text-muted)]" />}
                      </button>

                      {/* Project expanded content */}
                      {expandedProjects.has(proj.id) && (
                        <div className="px-4 pb-5 space-y-4 border-t border-[var(--bg-card-border)]">
                          <p className="text-sm text-[var(--text-secondary)] mt-4 leading-relaxed">{proj.description}</p>

                          {/* Responsibilities */}
                          <div>
                            <p className="text-xs font-mono text-accent mb-2 tracking-wider flex items-center gap-1.5"><CheckCircle size={12} />RESPONSIBILITIES</p>
                            <ul className="space-y-1.5">
                              {proj.responsibilities.map((r, i) => (
                                <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2">
                                  <span className="text-accent mt-1 shrink-0">›</span>
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tools */}
                          <div>
                            <p className="text-xs font-mono text-accent mb-2 tracking-wider flex items-center gap-1.5"><Wrench size={12} />TOOLS & TECH</p>
                            <div className="flex flex-wrap gap-1.5">
                              {proj.tools.map((t) => (
                                <span key={t} className="px-2 py-0.5 text-xs rounded-lg bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--bg-card-border)] font-mono">{t}</span>
                              ))}
                            </div>
                          </div>

                          {/* Achievements */}
                          <div>
                            <p className="text-xs font-mono text-emerald-400 mb-2 tracking-wider flex items-center gap-1.5"><Trophy size={12} />KEY ACHIEVEMENTS</p>
                            <ul className="space-y-1.5">
                              {proj.achievements.map((a, i) => (
                                <li key={i} className="text-sm text-[var(--text-secondary)] flex gap-2">
                                  <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
