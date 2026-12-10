import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Menu,
  X,
  ChevronDown,
  Github,
  Linkedin,
  MapPin,
  Cpu,
  Monitor,
  Database,
  FlaskConical,
  Copy,
  Check,
  ExternalLink,
  Search,
} from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_LAYERS, TIMELINE } from './data/portfolioData';
import { ProjectWireframe } from './components/ProjectWireframes';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { AiAssistant } from './components/AiAssistant';

const FILTER_CATEGORIES = ['All', 'Full-Stack & POS', 'Mobile & Commerce', 'Data Engineering'];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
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
  const [copiedStack, setCopiedStack] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Contact form state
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

  // Global keyboard shortcuts: Ctrl/Cmd+K for Command Palette, Escape to close modals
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

  const copyStackSnippet = () => {
    const snippet = 'const stack = ["React", "Node.js", "PostgreSQL", "Airbyte", "Docker"];';
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopiedStack(true);
    showToast('Copied stack.config.json snippet');
    setTimeout(() => setCopiedStack(false), 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMsg.trim()) return;
    setContactSent(true);
    showToast('Message ready — thank you for reaching out!');
  };

  const filteredProjects =
    activeFilter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  const skillIcons = {
    frontend: Monitor,
    backend: Database,
    data: FlaskConical,
  };

  const skillColors = {
    emerald: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400',
    cyan: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400',
    indigo: 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400',
  };

  return (
    <div className="min-h-screen relative">
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 origin-left z-50"
      />

      {/* Toast Notifications */}
      <div className="fixed top-20 right-5 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 24, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900/95 backdrop-blur-md border border-emerald-500/40 text-slate-100 text-xs sm:text-sm font-medium shadow-xl"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#06090F]/80 border-b border-slate-800/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 group focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-extrabold text-sm tracking-tight shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              {PROFILE.initials}
            </div>
            <span className="font-mono text-sm font-semibold tracking-tight text-slate-200 group-hover:text-emerald-400 transition-colors">
              ashfag<span className="text-emerald-400">.dev</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Architecture &amp; Skills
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
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono text-slate-400 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 transition-all flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-md shadow-emerald-500/20 transition-all"
            >
              Hire Me
            </a>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:bg-slate-800 border border-slate-800"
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
              className="md:hidden overflow-hidden border-t border-slate-800/80 bg-[#080D16] px-4 py-3 space-y-2"
            >
              {[
                { href: '#projects', label: 'Projects' },
                { href: '#skills', label: 'Architecture & Skills' },
                { href: '#experience', label: 'Experience' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 px-3 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800/70 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-24 space-y-24">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:col-span-7 bento-card rounded-3xl p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium mb-6">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span>{PROFILE.status}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                {PROFILE.name}
              </h1>
              <p className="mt-3 text-lg sm:text-2xl font-bold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {PROFILE.role}
              </p>

              <p className="mt-5 text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="px-5 py-3 rounded-xl text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors shadow-lg shadow-emerald-500/20 flex items-center gap-2"
              >
                <span>Explore Work</span>
                <ChevronDown className="w-4 h-4" />
              </motion.a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 transition-all flex items-center gap-2"
              >
                <Github className="w-4 h-4 text-slate-300" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 transition-all flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Telemetry & Metrics */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.12 } },
            }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            <div className="bento-card rounded-3xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={copyStackSnippet}
                    title="Copy stack config"
                    className="font-mono text-[11px] uppercase tracking-wider text-slate-400 hover:text-emerald-300 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-800 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>stack.config.json</span>
                    {copiedStack ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>

              <div className="font-mono text-xs sm:text-[13px] bg-[#080C14] border border-slate-800/90 rounded-2xl p-4 space-y-2 text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">// Core Production Stack</span>
                  <span className="text-emerald-400 text-[11px]">ACTIVE</span>
                </div>
                <p className="leading-relaxed">
                  <span className="text-cyan-400">const</span>{' '}
                  <span className="text-emerald-300">stack</span> = [
                  <span className="text-amber-300">"React"</span>,{' '}
                  <span className="text-amber-300">"Node.js"</span>,{' '}
                  <span className="text-amber-300">"PostgreSQL"</span>,{' '}
                  <span className="text-amber-300">"Airbyte"</span>,{' '}
                  <span className="text-amber-300">"Docker"</span>];
                </p>
                <div className="pt-1 flex items-center gap-2 text-slate-400 text-xs">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -3 }}
                className="bento-card rounded-3xl p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider">
                  Shipped
                </span>
                <div className="mt-3">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">4+</div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">Production Systems</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="bento-card rounded-3xl p-5 flex flex-col justify-between"
              >
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-wider">
                  Focus
                </span>
                <div className="mt-3">
                  <div className="text-base sm:text-lg font-bold text-white leading-snug">
                    End-to-End ETL
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">&amp; Full-Stack Apps</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* FEATURED PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Selected Engineering Work
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured Production Projects
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
                Real-world point-of-sale applications, local commerce platforms, and containerized
                ETL connectors built from architecture to deployment.
              </p>
            </div>

            {/* Animated Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800/90 self-start">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-emerald-400 shadow-sm"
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
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-slate-900 text-emerald-300 border border-slate-800">
                        {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-mono text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-cyan-500/10 transition-colors"
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>Inspect Architecture</span>
                      </button>
                    </div>

                    <div className="mb-5 overflow-hidden rounded-2xl">
                      <ProjectWireframe projectId={project.id} />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-cyan-400/90">{project.tagline}</p>
                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/80 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors flex items-center gap-1.5 shadow-sm"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 transition-colors flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
                      >
                        System Flow
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ARCHITECTURE & SKILLS BENTO MATRIX */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              Capabilities &amp; Tooling
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Architecture &amp; Technical Matrix
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              Organized by engineering layer—bridging responsive user interfaces, transactional
              relational backends, and automated data ingestion pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_LAYERS.map((layer, idx) => {
              const Icon = skillIcons[layer.id];
              return (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bento-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center mb-5 ${
                        skillColors[layer.accent]
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{layer.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {layer.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono bg-slate-900 text-slate-200 border border-slate-800 hover:border-emerald-500/40 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION TIMELINE */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Background &amp; Track Record
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="bento-card rounded-3xl p-6 sm:p-10"
          >
            <div className="relative border-l-2 border-slate-800 ml-3 sm:ml-4 space-y-10">
              {TIMELINE.map((item, idx) => {
                const dotColor =
                  item.accent === 'emerald'
                    ? 'bg-emerald-400'
                    : item.accent === 'cyan'
                    ? 'bg-cyan-400'
                    : 'bg-slate-500';
                const badgeColor =
                  item.accent === 'emerald'
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                    : item.accent === 'cyan'
                    ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                    : 'bg-slate-800 text-slate-300 border-slate-700';

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="relative pl-7 sm:pl-9"
                  >
                    <span
                      className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full ${dotColor} ring-4 ring-[#0D131F]`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                      <span className={`font-mono text-xs px-3 py-1 rounded-full border ${badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* CONTACT & DIRECT OUTREACH */}
        <section id="contact" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="bento-card rounded-3xl p-6 sm:p-10 relative overflow-hidden"
          >
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                    Let&apos;s Connect
                  </span>
                  <h2 className="mt-1.5 text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Ready to build reliable software &amp; data systems.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    Whether you&apos;re hiring for a Full-Stack Developer role, Data Engineering
                    position, or need a custom POS/commerce solution built, reach out directly.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#080C14] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 block">
                      Direct Email
                    </span>
                    <span className="font-mono text-sm sm:text-base font-semibold text-emerald-300 select-all">
                      {PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all flex items-center justify-center gap-2 shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-emerald-400" />
                    )}
                    <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-2"
                  >
                    <span>github.com/MOHAMED01ASFAK</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition-colors flex items-center gap-2"
                  >
                    <span>linkedin.com/in/mohamed-ashfag-a</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#080C14]/90 border border-slate-800/90 rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-white mb-4">Quick Message Composer</h3>
                {!contactSent ? (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="sender-name"
                          className="block text-xs font-medium text-slate-400 mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="sender-name"
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Recruiter / Founder Name"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="sender-email"
                          className="block text-xs font-medium text-slate-400 mb-1.5"
                        >
                          Work Email
                        </label>
                        <input
                          id="sender-email"
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="sender-message"
                        className="block text-xs font-medium text-slate-400 mb-1.5"
                      >
                        Opportunity or Project Details
                      </label>
                      <textarea
                        id="sender-message"
                        rows={3}
                        required
                        value={senderMsg}
                        onChange={(e) => setSenderMsg(e.target.value)}
                        placeholder="Hi Ashfag, we'd love to discuss a Full-Stack / Data Engineering opportunity..."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 transition-all shadow-md shadow-emerald-500/15"
                    >
                      Send Message
                    </button>
                  </form>
                ) : (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Message Prepared!</h4>
                    <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto">
                      Thank you for reaching out. You can also email{' '}
                      <span className="text-emerald-300 font-mono">{PROFILE.email}</span> directly
                      for an immediate response.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSenderName('');
                        setSenderEmail('');
                        setSenderMsg('');
                        setContactSent(false);
                      }}
                      className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                    >
                      Send Another Note
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs sm:text-sm text-slate-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with React, Framer Motion &amp; Tailwind CSS.</p>
          <p className="font-mono text-xs text-slate-400">Tamil Nadu, India • Open to Work</p>
        </div>
      </footer>

      {/* Modals & Interactive Overlays */}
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
