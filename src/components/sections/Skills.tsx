'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skillCategories } from '@/data/resume';
import { cn } from '@/lib/utils';

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="orb orb-cyan w-[400px] h-[400px] top-0 right-0 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// TECHNICAL EXPERTISE</p>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            A comprehensive stack built over 4+ years of enterprise QA engineering.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.07 }}
              onClick={() => setActiveCategory(activeCategory === cat.title ? null : cat.title)}
              className={cn(
                'glass rounded-2xl p-5 border cursor-pointer transition-all duration-300',
                activeCategory === cat.title
                  ? 'border-accent/40 shadow-glow scale-[1.01]'
                  : 'border-[var(--bg-card-border)] hover:border-accent/20 hover:shadow-glow-sm'
              )}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br', cat.color, 'bg-opacity-20')}>
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm text-[var(--text-primary)]">{cat.title}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{cat.skills.length} skills</p>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2.5">
                {(activeCategory === cat.title ? cat.skills : cat.skills.slice(0, 4)).map((skill, skillIdx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-[var(--text-secondary)] font-mono">{skill.name}</span>
                      <span className="text-xs text-[var(--text-muted)]">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 0.8, delay: catIdx * 0.05 + skillIdx * 0.05, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                ))}
                {activeCategory !== cat.title && cat.skills.length > 4 && (
                  <p className="text-xs text-accent text-center pt-1">+{cat.skills.length - 4} more · click to expand</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech logo cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 glass rounded-2xl p-6 border border-[var(--bg-card-border)]"
        >
          <p className="text-xs font-mono text-accent text-center mb-5 tracking-wider">// ALL TECHNOLOGIES</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              'Selenium WebDriver', 'TestNG', 'Cucumber', 'Rest Assured', 'Core Java', 'SQL',
              'Apache JMeter', 'Postman', 'Jenkins', 'GitHub Actions', 'Appium', 'Xcode',
              'Android Studio', 'TestFlight', 'App Store Connect', 'Google Play Console',
              'IntelliJ IDEA', 'Jira', 'Linear', 'DBeaver', 'phpMyAdmin', 'Agile/Scrum',
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs rounded-lg glass border border-[var(--bg-card-border)] text-[var(--text-secondary)] hover:text-accent hover:border-accent/30 transition-all font-mono cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
