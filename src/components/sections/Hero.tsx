'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Download, ChevronRight, MapPin } from 'lucide-react';
import { personalInfo } from '@/data/resume';

const typingPhrases = [
  'QA Automation Engineer',
  'Test Framework Architect',
  'CI/CD Integration Expert',
  'Performance Testing Specialist',
  'BDD & Selenium Expert',
];

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = typingPhrases[phraseIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayed.length < phrase.length) {
          setDisplayed(phrase.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(displayed.slice(0, -1));
        } else {
          setIsDeleting(false);
          setPhraseIndex((i) => (i + 1) % typingPhrases.length);
        }
      }
    }, isDeleting ? 40 : 70);
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, phraseIndex]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="orb orb-cyan w-[600px] h-[600px] -top-40 -left-20" />
      <div className="orb orb-blue w-[500px] h-[500px] -bottom-20 -right-20" />
      <div className="orb orb-emerald w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-accent/20 text-xs font-mono text-accent">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to new opportunities · Mumbai, India
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1 variants={itemVariants} className="font-display text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            <span className="text-[var(--text-primary)]">Kiran </span>
            <span className="text-gradient glow-text">Nikam</span>
          </motion.h1>

          {/* Typing role */}
          <motion.div variants={itemVariants} className="h-10 flex items-center justify-center mb-6">
            <span className="font-mono text-xl sm:text-2xl text-accent">
              {displayed}
              <span className="cursor-blink">|</span>
            </span>
          </motion.div>

          {/* Value prop */}
          <motion.p variants={itemVariants} className="text-[var(--text-secondary)] text-lg sm:text-xl max-w-2xl mx-auto mb-4 leading-relaxed">
            {personalInfo.tagline}
          </motion.p>

          {/* Key stats pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center mb-10">
            {[
              { value: '4+', label: 'Years Experience' },
              { value: '70%', label: 'Regression Reduced' },
              { value: '10x', label: 'Throughput Scaled' },
              { value: '900+', label: 'Test Cases' },
            ].map((stat) => (
              <div key={stat.label} className="glass px-4 py-2 rounded-xl border border-[var(--bg-card-border)] text-center">
                <span className="font-display font-bold text-accent text-lg block">{stat.value}</span>
                <span className="text-xs text-[var(--text-muted)]">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:shadow-glow transition-all hover:scale-105 text-sm"
            >
              View Projects <ChevronRight size={16} />
            </a>
            <a
              href="/kiran-nikam-resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-accent/30 text-accent hover:bg-[var(--accent-glow)] transition-all hover:scale-105 text-sm font-medium"
            >
              <Download size={16} /> Download Resume
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--bg-card-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all hover:scale-105 text-sm font-medium"
            >
              <Mail size={16} /> Get In Touch
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex justify-center gap-4">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 glass rounded-xl border border-[var(--bg-card-border)] text-[var(--text-muted)] hover:text-accent hover:border-accent/30 transition-all">
              <Github size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 glass rounded-xl border border-[var(--bg-card-border)] text-[var(--text-muted)] hover:text-accent hover:border-accent/30 transition-all">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="p-2.5 glass rounded-xl border border-[var(--bg-card-border)] text-[var(--text-muted)] hover:text-accent hover:border-accent/30 transition-all">
              <Mail size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-muted)] flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono tracking-wider">scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
