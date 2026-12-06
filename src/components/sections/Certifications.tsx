'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { certifications } from '@/data/resume';

export function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="orb orb-blue w-[400px] h-[400px] top-0 right-0 opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// CERTIFICATIONS</p>
          <h2 className="section-title">Certifications</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            Credentials validating expertise across QA automation and testing disciplines.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 border border-[var(--bg-card-border)] hover:border-accent/30 hover:shadow-glow transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Award size={22} className="text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-1">
                {cert.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-1">{cert.issuer}</p>
              <p className="text-xs text-[var(--text-muted)] mb-4">{cert.date}</p>

              <div className="flex gap-3">
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                  >
                    <ExternalLink size={14} /> Verify
                  </a>
                )}
                {cert.fileUrl && (
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                  >
                    <FileText size={14} /> View Certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
