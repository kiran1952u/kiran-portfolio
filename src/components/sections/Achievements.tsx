'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { achievements } from '@/data/resume';

function AnimatedNumber({ target, inView }: { target: string; inView: boolean }) {
  const [displayed, setDisplayed] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    const suffix = target.replace(/[0-9.]/g, '');
    if (isNaN(num)) { setDisplayed(target); return; }

    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * num);
      setDisplayed(current + suffix);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, target]);

  return <span>{displayed}</span>;
}

export function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="achievements" className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden">
      <div className="orb orb-cyan w-[500px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// IMPACT & METRICS</p>
          <h2 className="section-title">Achievements</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            Measurable results delivered across 4+ years of enterprise QA engineering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 border border-[var(--bg-card-border)] hover:border-accent/30 hover:shadow-glow transition-all group text-center"
            >
              <div className="text-3xl mb-3">{ach.icon}</div>
              <div className="font-display text-4xl sm:text-5xl font-bold text-gradient mb-2 group-hover:glow-text transition-all">
                <AnimatedNumber target={ach.metric} inView={inView} />
              </div>
              <p className="font-display font-semibold text-[var(--text-primary)] mb-2">{ach.label}</p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{ach.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 glass rounded-2xl p-8 border border-accent/20 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-indigo-600/5" />
          <div className="relative z-10">
            <h3 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-2">
              Ready to bring these results to your team?
            </h3>
            <p className="text-[var(--text-secondary)] mb-6 max-w-lg mx-auto">
              I&apos;m actively looking for QA Automation Engineer roles where I can drive quality at scale.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:shadow-glow transition-all hover:scale-105 text-sm"
              >
                Let&apos;s Talk
              </a>
              <a
                href="/kiran-nikam-resume.pdf"
                download
                className="px-6 py-3 rounded-xl glass border border-accent/30 text-accent hover:bg-[var(--accent-glow)] transition-all hover:scale-105 text-sm font-medium"
              >
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
