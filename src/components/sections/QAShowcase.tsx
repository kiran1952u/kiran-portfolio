'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FileText, Bug, ClipboardList, Target, Table, BarChart2, ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { qaShowcaseItems } from '@/data/resume';
import { cn } from '@/lib/utils';

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  'Test Case': { icon: ClipboardList, color: 'text-cyan-400', bg: 'from-cyan-500/15 to-blue-600/15 border-cyan-400/20' },
  'Bug Report': { icon: Bug, color: 'text-red-400', bg: 'from-red-500/15 to-rose-600/15 border-red-400/20' },
  'Test Plan': { icon: FileText, color: 'text-violet-400', bg: 'from-violet-500/15 to-purple-600/15 border-violet-400/20' },
  'Test Strategy': { icon: Target, color: 'text-orange-400', bg: 'from-orange-500/15 to-amber-600/15 border-orange-400/20' },
  'RTM': { icon: Table, color: 'text-emerald-400', bg: 'from-emerald-500/15 to-teal-600/15 border-emerald-400/20' },
  'Automation Report': { icon: BarChart2, color: 'text-blue-400', bg: 'from-blue-500/15 to-indigo-600/15 border-blue-400/20' },
};

export function QAShowcase() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [expanded, setExpanded] = useState<Set<number>>(new Set([0]));

  const toggle = (i: number) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <section id="qa-showcase" className="py-24 relative overflow-hidden">
      <div className="orb orb-blue w-[400px] h-[400px] top-0 left-0 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// QA DELIVERABLES</p>
          <h2 className="section-title">QA Work Showcase</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            Real samples from production QA work: test cases, bug reports, strategies, and CI reports.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {qaShowcaseItems.map((item, idx) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            const isExpanded = expanded.has(idx);

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={cn(
                  'glass rounded-2xl border overflow-hidden transition-all duration-300',
                  isExpanded ? 'border-accent/30 shadow-glow-sm' : 'border-[var(--bg-card-border)] hover:border-accent/15'
                )}
              >
                {/* Header */}
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 text-left"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className={cn('p-2 rounded-xl bg-gradient-to-br border', config.bg)}>
                      <Icon size={16} className={config.color} />
                    </div>
                    <span className={cn('text-xs px-2 py-0.5 rounded-full border bg-gradient-to-r font-mono', config.bg, config.color)}>
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-[var(--text-primary)] text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {item.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs rounded bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--bg-card-border)] font-mono">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 mt-3 text-xs text-accent">
                    <Terminal size={11} />
                    <span>Preview</span>
                    {isExpanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                  </div>
                </button>

                {/* Preview terminal */}
                {isExpanded && (
                  <div className="mx-5 mb-5 rounded-xl bg-[#0a0f1a] border border-[var(--bg-card-border)] overflow-hidden">
                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--bg-card-border)]">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                      <span className="ml-2 text-xs text-[var(--text-muted)] font-mono">{item.type.toLowerCase().replace(' ', '_')}.txt</span>
                    </div>
                    <div className="p-3 space-y-1">
                      {item.preview.map((line, lineIdx) => (
                        <p key={lineIdx} className="text-xs font-mono text-emerald-300/80 leading-relaxed">
                          <span className="text-accent/40 select-none">{String(lineIdx + 1).padStart(2, '0')} </span>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
