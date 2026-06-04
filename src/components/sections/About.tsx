'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote, Lightbulb, Target, Users, Zap } from 'lucide-react';
import { personalInfo } from '@/data/resume';

const strengths = [
  { icon: Zap, label: 'Automation Architecture', desc: 'POM + BDD frameworks that scale with the team' },
  { icon: Target, label: 'Zero-Defect Mindset', desc: 'Shift-left testing to catch bugs before they ship' },
  { icon: Users, label: 'Cross-Functional Collaboration', desc: 'Dev, BA, product alignment every sprint' },
  { icon: Lightbulb, label: 'Performance Engineering', desc: 'JMeter load tests at enterprise lakh-scale volumes' },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="orb orb-blue w-[400px] h-[400px] top-0 right-0 opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div variants={container} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {/* Section header */}
          <motion.div variants={item} className="mb-14 text-center">
            <p className="text-accent font-mono text-sm mb-2 tracking-wider">// WHO I AM</p>
            <h2 className="section-title">About Me</h2>
            <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
              Turning quality chaos into automated confidence — one test framework at a time.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left: Summary + philosophy */}
            <div className="space-y-6">
              <motion.div variants={item} className="glass rounded-2xl p-6 border border-[var(--bg-card-border)]">
                <p className="text-[var(--text-secondary)] leading-relaxed text-[15px]">
                  {personalInfo.summary}
                </p>
              </motion.div>

              <motion.div variants={item} className="glass rounded-2xl p-6 border border-accent/15 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-accent/20">
                  <Quote size={40} />
                </div>
                <p className="text-xs font-mono text-accent mb-3 tracking-wider">// TESTING PHILOSOPHY</p>
                <p className="text-[var(--text-secondary)] leading-relaxed text-[15px] italic">
                  {personalInfo.philosophy}
                </p>
              </motion.div>

              {/* Education */}
              <motion.div variants={item} className="glass rounded-2xl p-6 border border-[var(--bg-card-border)]">
                <p className="text-xs font-mono text-accent mb-4 tracking-wider">// EDUCATION</p>
                <div className="space-y-3">
                  <div>
                    <p className="font-display font-semibold text-[var(--text-primary)]">B.Sc. Information Technology</p>
                    <p className="text-sm text-[var(--text-secondary)]">Mumbai University · 2021</p>
                  </div>
                  <div className="border-t border-[var(--bg-card-border)] pt-3">
                    <p className="font-display font-semibold text-[var(--text-primary)]">HSC — Maharashtra State Board</p>
                    <p className="text-sm text-[var(--text-secondary)]">2018</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Strength cards */}
            <div className="space-y-4">
              <motion.p variants={item} className="text-xs font-mono text-accent tracking-wider">// PROFESSIONAL STRENGTHS</motion.p>
              {strengths.map((s) => (
                <motion.div
                  key={s.label}
                  variants={item}
                  className="glass rounded-2xl p-5 border border-[var(--bg-card-border)] flex items-start gap-4 hover:border-accent/30 hover:shadow-glow-sm transition-all group"
                >
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 border border-accent/20 group-hover:shadow-glow-sm transition-all">
                    <s.icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-[var(--text-primary)] mb-1">{s.label}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{s.desc}</p>
                  </div>
                </motion.div>
              ))}

              {/* Tech stack quick view */}
              <motion.div variants={item} className="glass rounded-2xl p-5 border border-[var(--bg-card-border)]">
                <p className="text-xs font-mono text-accent mb-3 tracking-wider">// CORE TECH STACK</p>
                <div className="flex flex-wrap gap-2">
                  {['Selenium', 'TestNG', 'Cucumber', 'Rest Assured', 'Java', 'Jenkins', 'JMeter', 'Postman', 'Appium', 'SQL'].map((tech) => (
                    <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-[var(--accent-glow)] text-accent border border-accent/20 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
