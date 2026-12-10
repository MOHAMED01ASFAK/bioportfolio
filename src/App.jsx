import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_LAYERS, TIMELINE } from './data/portfolioData';
import { ProjectShowcasePreview } from './components/ProjectShowcasePreview';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { AiAssistant } from './components/AiAssistant';

const FILTER_CATEGORIES = ['All', 'Full-Stack & POS', 'Mobile & Commerce', 'Data Engineering'];

const reveal = {
  hidden: { opacity: 0, y: 18 },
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
    <div className="min-h-screen relative text-[#EAEAEA]">
      {/* Warm Orange Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FD6F00] to-[#E60026] origin-left z-50"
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
              className="pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1B1B1B] border border-[#FD6F00]/40 text-white text-xs sm:text-sm font-medium shadow-2xl"
            >
              <span className="w-2 h-2 rounded-full bg-[#FD6F00]" />
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#121212]/85 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 focus:outline-none">
            <span className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-[#FA6E00] to-[#E60026] bg-clip-text text-transparent">
              ASHFAG
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#959595]">
            <a href="#top" className="text-[#FD6F00] font-semibold transition-colors">
              Home
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              About me
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact me
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              title="Quick Command Palette (Ctrl+K)"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-[#959595] hover:text-white bg-[#1B1B1B] border border-[#2A2A2A] transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-[#FD6F00]" />
              <span>⌘K</span>
            </button>

            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#FD6F00] to-[#E46400] hover:brightness-110 transition-all shadow-lg shadow-[#FD6F00]/20"
            >
              Hire Me
            </a>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg text-[#EAEAEA] hover:bg-[#1B1B1B] border border-[#2A2A2A]"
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
              className="md:hidden overflow-hidden border-t border-white/10 bg-[#121212] px-5 py-3 space-y-1"
            >
              {[
                { href: '#top', label: 'Home' },
                { href: '#projects', label: 'Portfolio' },
                { href: '#skills', label: 'Skills' },
                { href: '#experience', label: 'About me' },
                { href: '#contact', label: 'Contact me' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 px-3 rounded-lg text-sm text-[#BABABA] hover:bg-[#1B1B1B] hover:text-[#FD6F00]"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-28 space-y-28">
        {/* HERO SECTION (Matching Reference Color Effect + Portrait) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-1.5">
              <p className="text-base sm:text-lg text-[#707070] font-medium">Hi I am</p>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#959595]">
                {PROFILE.name}
              </h2>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-[#FA6E00] via-[#FD6F00] to-[#CA5900] bg-clip-text text-transparent">
              Full-Stack Developer &amp; Data Engineer
            </h1>

            <p className="text-sm sm:text-base text-[#959595] leading-relaxed max-w-xl">
              Computer Science Engineer based in Chennai / Periyakulam, India. Building production
              POS platforms, hyperlocal commerce apps, and automated Airbyte ETL pipelines.
            </p>

            {/* Circular Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full border border-[#575757] bg-[#1B1B1B] hover:border-[#FD6F00] text-[#BABABA] hover:text-[#FD6F00] flex items-center justify-center transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-[#575757] bg-[#1B1B1B] hover:border-[#FD6F00] text-[#BABABA] hover:text-[#FD6F00] flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy Email"
                className="w-10 h-10 rounded-full border border-[#575757] bg-[#1B1B1B] hover:border-[#FD6F00] text-[#BABABA] hover:text-[#FD6F00] flex items-center justify-center transition-colors"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-[#FD6F00]" />
                ) : (
                  <Mail className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="px-7 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#FD6F00] to-[#E46400] hover:brightness-110 transition-all shadow-lg shadow-[#FD6F00]/25"
              >
                Hire Me
              </motion.a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="px-6 py-3 rounded-lg text-sm font-semibold text-[#959595] hover:text-white border border-[#959595]/70 hover:border-white transition-colors inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <button
                type="button"
                onClick={() => setAiOpen(true)}
                className="px-4 py-3 rounded-lg text-sm font-medium text-[#EAEAEA] bg-[#1B1B1B] hover:bg-[#242424] border border-[#2F2F2F] hover:border-[#FD6F00]/50 transition-colors inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#FD6F00]" />
                <span>Ask Voice AI</span>
              </button>
            </div>

            {/* 3-Column Metrics Bar (Matching Reference) */}
            <div className="mt-4 bg-[#1B1B1B] border border-[#262626] rounded-xl p-5 grid grid-cols-3 divide-x divide-[#333333] max-w-lg">
              <div className="pr-4">
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FD6F00]">
                  4+
                </div>
                <div className="text-xs sm:text-sm text-[#DFDFDF] mt-1 font-medium">
                  Production Systems
                </div>
              </div>
              <div className="px-4">
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FD6F00]">
                  3+
                </div>
                <div className="text-xs sm:text-sm text-[#DFDFDF] mt-1 font-medium">
                  Tech Layers
                </div>
              </div>
              <div className="pl-4">
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#FD6F00]">
                  100%
                </div>
                <div className="text-xs sm:text-sm text-[#DFDFDF] mt-1 font-medium">
                  End-to-End Built
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Column: Compact Circular Spotlight + Studio-Tinted Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative"
          >
            {/* Subtle Warm Orange Glow Behind Circle */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-[#FD6F00]/12 blur-3xl" />
            </div>

            {/* Compact Circular Backdrop & Upper-Body Portrait */}
            <div className="relative w-60 h-60 sm:w-[300px] sm:h-[300px] rounded-full bg-[#1B1B1B] ring-1 ring-[#FD6F00]/25 overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] flex items-center justify-center group">
              <img
                src="/ashfag.jpg"
                alt="Mohamed Ashfag A"
                className="w-full h-full object-cover object-top scale-[1.7] origin-[50%_11%] grayscale-[45%] contrast-115 brightness-95 group-hover:grayscale-0 group-hover:scale-[1.75] transition-all duration-500"
              />
              {/* Radial Dark Vignette + Bottom Blend into #121212 */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, transparent 48%, rgba(18, 18, 18, 0.72) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent pointer-events-none" />
              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#121212]/90 backdrop-blur-md border border-[#FD6F00]/35 flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FD6F00] animate-pulse" />
                <span className="text-[10px] font-mono text-[#EAEAEA]">Open to Work</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* PORTFOLIO / PROJECTS */}
        <section id="projects" className="scroll-mt-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#262626] pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#FD6F00]">
                Portfolio
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Featured Production Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 bg-[#1B1B1B] p-1.5 rounded-xl border border-[#2A2A2A] self-start">
              {FILTER_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isActive ? 'text-white' : 'text-[#959595] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workFilterTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-[#FD6F00]"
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
                  whileHover={{ y: -4 }}
                  className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#707070] mb-4">
                      <span className="text-[#FD6F00]">
                        0{idx + 1} — {project.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-[#BABABA] hover:text-[#FD6F00] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Architecture</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mb-5">
                      <ProjectShowcasePreview project={project} />
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FD6F00] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-[#959595]">{project.tagline}</p>

                    <p className="mt-4 text-sm text-[#BABABA] leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#262626] pt-4">
                      {project.architecture.highlights.slice(0, 2).map((item) => (
                        <li key={item} className="text-xs text-[#DFDFDF] flex items-start gap-2">
                          <span className="text-[#FD6F00] mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#262626] space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#121212] text-[#DFDFDF] border border-[#2A2A2A]"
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
                          className="px-4 py-2 rounded-lg text-white bg-[#FD6F00] hover:brightness-110 transition-all inline-flex items-center gap-1.5"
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
                          className="px-4 py-2 rounded-lg text-[#EAEAEA] bg-[#121212] hover:bg-[#242424] border border-[#2F2F2F] transition-colors inline-flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-[#959595] hover:text-[#FD6F00] transition-colors ml-auto"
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

        {/* SKILLS */}
        <section id="skills" className="scroll-mt-24 space-y-10">
          <div className="border-b border-[#262626] pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FD6F00]">
              Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Architecture &amp; Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_LAYERS.map((layer, idx) => (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div>
                  <span className="font-mono text-xs text-[#FD6F00]">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{layer.title}</h3>
                  <p className="mt-2 text-sm text-[#959595] leading-relaxed">{layer.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#262626]">
                  {layer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#121212] text-[#DFDFDF] border border-[#2A2A2A] hover:border-[#FD6F00]/50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ABOUT / EXPERIENCE */}
        <section id="experience" className="scroll-mt-24 space-y-10">
          <div className="border-b border-[#262626] pb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FD6F00]">
              About Me
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <div className="divide-y divide-[#262626] border-t border-b border-[#262626]">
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
                  <span className="font-mono text-xs text-[#FD6F00]">{item.badge}</span>
                </div>
                <div className="md:col-span-8 space-y-2">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#959595] leading-relaxed">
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
                <span className="font-mono text-xs uppercase tracking-widest text-[#FD6F00]">
                  Contact Me
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Let&apos;s build something impactful.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#959595] leading-relaxed">
                  Available for Full-Stack Software Developer and Data Engineering roles, as well as
                  custom POS or commerce builds.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#121212] border border-[#2A2A2A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#707070] block">
                    Direct Email
                  </span>
                  <span className="font-mono text-sm text-[#FD6F00] select-all">{PROFILE.email}</span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1B1B1B] hover:bg-[#242424] text-white border border-[#333333] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#FD6F00]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#FD6F00]" />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-3 text-xs font-medium">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121212] hover:bg-[#242424] text-[#DFDFDF] border border-[#2A2A2A] inline-flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FD6F00]" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#121212] hover:bg-[#242424] text-[#DFDFDF] border border-[#2A2A2A] inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FD6F00]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#121212] border border-[#2A2A2A] rounded-xl p-5 sm:p-6">
              <h3 className="font-display text-base font-semibold text-white mb-4">
                Send a Message
              </h3>
              {!contactSent ? (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="sender-name" className="block text-xs text-[#959595] mb-1.5">
                        Name
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B1B1B] border border-[#2A2A2A] text-sm text-white placeholder-[#707070] focus:outline-none focus:border-[#FD6F00]"
                      />
                    </div>
                    <div>
                      <label htmlFor="sender-email" className="block text-xs text-[#959595] mb-1.5">
                        Email
                      </label>
                      <input
                        id="sender-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B1B1B] border border-[#2A2A2A] text-sm text-white placeholder-[#707070] focus:outline-none focus:border-[#FD6F00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sender-message" className="block text-xs text-[#959595] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="sender-message"
                      rows={3}
                      required
                      value={senderMsg}
                      onChange={(e) => setSenderMsg(e.target.value)}
                      placeholder="Role, project scope, or timeline..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1B1B1B] border border-[#2A2A2A] text-sm text-white placeholder-[#707070] focus:outline-none focus:border-[#FD6F00] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#FD6F00] to-[#E46400] hover:brightness-110 transition-all"
                  >
                    Send Message
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#1B1B1B] border border-[#FD6F00]/40 text-[#FD6F00] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-white">Message Ready</h4>
                  <p className="text-xs sm:text-sm text-[#959595] max-w-sm mx-auto">
                    Thanks for reaching out. For immediate replies, email{' '}
                    <span className="text-[#FD6F00] font-mono">{PROFILE.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSenderName('');
                      setSenderEmail('');
                      setSenderMsg('');
                      setContactSent(false);
                    }}
                    className="mt-2 px-4 py-1.5 rounded-lg text-xs font-medium bg-[#1B1B1B] hover:bg-[#242424] text-white border border-[#2A2A2A]"
                  >
                    Send Another
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#262626] py-8 text-xs sm:text-sm text-[#707070]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p className="font-mono text-xs text-[#959595]">Chennai / Periyakulam, India</p>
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
