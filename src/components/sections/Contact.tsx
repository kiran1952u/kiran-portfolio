'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Linkedin, Github, MapPin, Send, Phone, CheckCircle } from 'lucide-react';
import { personalInfo } from '@/data/resume';

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="orb orb-cyan w-[400px] h-[400px] top-0 right-0 opacity-30" />
      <div className="orb orb-blue w-[300px] h-[300px] bottom-0 left-0 opacity-30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent font-mono text-sm mb-2 tracking-wider">// GET IN TOUCH</p>
          <h2 className="section-title">Contact Me</h2>
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto mt-3">
            Open to full-time roles, freelance QA automation projects, and consulting opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-6 border border-[var(--bg-card-border)]">
              <p className="text-xs font-mono text-accent mb-5 tracking-wider">// CONTACT INFO</p>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
                  { icon: MapPin, label: 'Location', value: personalInfo.location, href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4 group">
                    <div className="p-2.5 rounded-xl bg-[var(--accent-glow)] border border-accent/20">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-muted)]">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-[var(--text-primary)] hover:text-accent transition-colors font-medium">{value}</a>
                      ) : (
                        <p className="text-sm text-[var(--text-primary)] font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-[var(--bg-card-border)]">
              <p className="text-xs font-mono text-accent mb-4 tracking-wider">// SOCIAL PROFILES</p>
              <div className="space-y-3">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--accent-glow)] border border-transparent hover:border-accent/20 transition-all group">
                  <Linkedin size={20} className="text-[#0A66C2]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">LinkedIn</p>
                    <p className="text-xs text-[var(--text-muted)]">linkedin.com/in/kirannikam19</p>
                  </div>
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--accent-glow)] border border-transparent hover:border-accent/20 transition-all group">
                  <Github size={20} className="text-[var(--text-primary)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">GitHub</p>
                    <p className="text-xs text-[var(--text-muted)]">github.com/kirannikam211</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass rounded-2xl p-5 border border-emerald-400/20 bg-emerald-400/5">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Available for Opportunities</p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Open to full-time · Mumbai / Remote</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <div className="glass rounded-2xl p-8 border border-emerald-400/20 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2">Message Sent!</h3>
                <p className="text-[var(--text-secondary)] text-sm">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 border border-[var(--bg-card-border)] space-y-4">
                <p className="text-xs font-mono text-accent mb-2 tracking-wider">// SEND A MESSAGE</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: 'name', label: 'Your Name', type: 'text', placeholder: 'Jane Smith' },
                    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'jane@company.com' },
                  ].map((f) => (
                    <div key={f.name}>
                      <label className="text-xs text-[var(--text-muted)] mb-1.5 block">{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        required
                        value={form[f.name as keyof typeof form]}
                        onChange={(e) => setForm((prev) => ({ ...prev, [f.name]: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--bg-card-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-accent/40 transition-colors"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Subject</label>
                  <input
                    type="text"
                    placeholder="Job Opportunity / Freelance QA / Collaboration"
                    required
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--bg-card-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-accent/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--text-muted)] mb-1.5 block">Message</label>
                  <textarea
                    placeholder="Hi Kiran, I'd like to discuss a QA automation role at..."
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--bg-card-border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm focus:outline-none focus:border-accent/40 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:shadow-glow transition-all hover:scale-[1.01] disabled:opacity-70 disabled:scale-100 text-sm"
                >
                  {sending ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Send Message
                    </>
                  )}
                </button>
                <p className="text-xs text-[var(--text-muted)] text-center">
                  Or email directly at{' '}
                  <a href={`mailto:${personalInfo.email}`} className="text-accent hover:underline">
                    {personalInfo.email}
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
