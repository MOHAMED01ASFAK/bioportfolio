import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_LAYERS, TIMELINE } from './data/portfolioData';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { AiAssistant } from './components/AiAssistant';

const FILTER_CATEGORIES = ['All', 'Full-Stack & POS', 'Mobile & Commerce', 'Data Engineering'];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Contact form
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMsg, setSenderMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const showToast = (message) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
        setResumeOpen(false);
        setCmdOpen(false);
        setAiOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    showToast(`Copied ${PROFILE.email} to clipboard`);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMsg.trim()) return;
    setContactSent(true);
    showToast('Message prepared — thank you for reaching out!');
  };

  const filteredProjects =
    activeFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen relative text-zinc-100">
      {/* Hairline Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-zinc-100 origin-left z-50"
      />

      {/* Toast Notifications */}
      <div className="fixed top-20 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              className="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-100 text-xs sm:text-sm font-medium shadow-2xl"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0A0A0B]/85 border-b border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 group focus:outline-none">
            <span className="font-display font-bold text-base tracking-tight text-white">
              Mohamed Ashfag
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 border border-zinc-800 rounded-full px-2.5 py-0.5 bg-zinc-900/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Available
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            <a href="#projects" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Stack
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              title="Quick Command Palette (Ctrl+K)"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono text-zinc-400 hover:text-zinc-200 bg-zinc-900 border border-zinc-800 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-zinc-200 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-400" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-zinc-950 bg-zinc-100 hover:bg-white transition-colors"
            >
              Get in touch
            </a>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg text-zinc-300 hover:bg-zinc-900 border border-zinc-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-zinc-800 bg-[#0A0A0B] px-5 py-3 space-y-1"
            >
              {[
                { href: '#projects', label: 'Work' },
                { href: '#skills', label: 'Stack' },
                { href: '#experience', label: 'Experience' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 px-3 rounded-lg text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-24 pb-28 space-y-28">
        {/* EDITORIAL HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="lg:col-span-8 space-y-7"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{PROFILE.location}</span>
              <span className="text-zinc-700">/</span>
              <span>{PROFILE.role}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.06]">
              Building production commerce systems &amp; automated data pipelines.
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
              I&apos;m <span className="text-zinc-100 font-medium">{PROFILE.name}</span>, a
              Computer Science Engineer from Tamil Nadu, India. I design and ship full-stack POS
              software, hyperlocal grocery apps, and containerized Airbyte ETL pipelines.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-zinc-950 bg-zinc-100 hover:bg-white transition-colors inline-flex items-center gap-2"
              >
                <span>Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Ask Voice AI</span>
              </button>

              <div className="flex items-center gap-1 sm:ml-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy Email"
                  className="p-2.5 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800 transition-colors"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Spec Sheet */}
          <motion.aside
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.1 } },
            }}
            className="lg:col-span-4 editorial-card rounded-2xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Overview
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to work
              </span>
            </div>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Core Stack
                </dt>
                <dd className="mt-1 text-zinc-200 font-medium">
                  React, Node.js, PostgreSQL, Airbyte, Docker, Kubernetes
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Shipped Systems
                </dt>
                <dd className="mt-1 text-zinc-200 font-medium">
                  4+ Production POS, Commerce &amp; ETL Apps
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Direct Email
                </dt>
                <dd className="mt-1">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="font-mono text-xs text-zinc-300 hover:text-white inline-flex items-center gap-1.5"
                  >
                    <span>{PROFILE.email}</span>
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-zinc-500" />
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </motion.aside>
        </section>

        {/* SELECTED WORK */}
        <section id="projects" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800/80 pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                01 / Selected Work
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Production Projects
              </h2>
            </div>

            {/* Minimalist Animated Filter Tabs */}
            <div className="flex flex-wrap gap-1 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800 self-start">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workFilterTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-zinc-100"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 mb-4">
                      <span>0{idx + 1} — {project.category}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-zinc-300 hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-amber-400/90">{project.tagline}</p>

                    <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-zinc-800/80 pt-4">
                      {project.architecture.highlights.slice(0, 2).map((item) => (
                        <li key={item} className="text-xs text-zinc-300 flex items-start gap-2">
                          <span className="text-zinc-500 mt-0.5">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-zinc-800/80 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg text-zinc-950 bg-zinc-100 hover:bg-white transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors inline-flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-zinc-400 hover:text-white transition-colors ml-auto"
                      >
                        System Flow →
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* TECHNICAL MATRIX */}
        <section id="skills" className="scroll-mt-24 space-y-10">
          <div className="border-b border-zinc-800/80 pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              02 / Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Architecture &amp; Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-zinc-800 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-zinc-800 bg-[#0E0E10]">
            {SKILL_LAYERS.map((layer, idx) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div>
                  <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{layer.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{layer.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-800/80">
                  {layer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-900/90 text-zinc-300 border border-zinc-800 hover:border-zinc-600 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section id="experience" className="scroll-mt-24 space-y-10">
          <div className="border-b border-zinc-800/80 pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              03 / Background
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <div className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs text-zinc-400">{item.badge}</span>
                </div>
                <div className="md:col-span-8 space-y-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24">
          <div className="editorial-card rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  04 / Contact
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Let&apos;s build something reliable.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Available for Full-Stack Software Developer and Data Engineering roles, as well as
                  custom POS or commerce builds.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Email
                  </span>
                  <span className="font-mono text-sm text-zinc-100 select-all">{PROFILE.email}</span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-3 text-xs font-medium">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 inline-flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-zinc-950/80 border border-zinc-800 rounded-xl p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">
                Send a note
              </h3>
              {!contactSent ? (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sender-name"
                        className="block text-xs text-zinc-400 mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sender-email"
                        className="block text-xs text-zinc-400 mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="sender-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sender-message"
                      className="block text-xs text-zinc-400 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="sender-message"
                      rows={3}
                      required
                      value={senderMsg}
                      onChange={(e) => setSenderMsg(e.target.value)}
                      placeholder="Role, project scope, or timeline..."
                      className="w-full px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg text-sm font-semibold text-zinc-950 bg-zinc-100 hover:bg-white transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-white">Message Ready</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto">
                    Thanks for reaching out. For immediate replies, email{' '}
                    <span className="text-zinc-200 font-mono">{PROFILE.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSenderName('');
                      setSenderEmail('');
                      setSenderMsg('');
                      setContactSent(false);
                    }}
                    className="mt-2 px-4 py-1.5 rounded-lg text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700"
                  >
                    Send Another
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-xs sm:text-sm text-zinc-500">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p className="font-mono text-xs text-zinc-500">Chennai / Periyakulam, India</p>
        </div>
      </footer>

      <ArchitectureModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={copyEmail}
        onOpenAi={() => setAiOpen(true)}
        onInspectProject={(p) => setSelectedProject(p)}
      />
      <AiAssistant
        isOpen={aiOpen}
        onToggle={() => setAiOpen((o) => !o)}
        onClose={() => setAiOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={copyEmail}
        onInspectProject={(p) => setSelectedProject(p)}
        showToast={showToast}
      />
    </div>
  );
}
