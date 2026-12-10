import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Copy, Sparkles, Cpu, ArrowRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onCopyEmail,
  onOpenAi,
  onInspectProject,
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = [
    {
      id: 'ai',
      label: 'Ask Ashfag AI (Voice Assistant)',
      hint: 'AI Bot',
      icon: Sparkles,
      run: () => {
        onClose();
        onOpenAi();
      },
    },
    {
      id: 'resume',
      label: 'Open ATS Resume / Save PDF',
      hint: 'Modal',
      icon: FileText,
      run: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      id: 'email',
      label: 'Copy Direct Email (asfaq94.md@gmail.com)',
      hint: 'Clipboard',
      icon: Copy,
      run: () => {
        onClose();
        onCopyEmail();
      },
    },
    {
      id: 'projects',
      label: 'Jump to Featured Projects',
      hint: 'Section',
      icon: ArrowRight,
      run: () => {
        onClose();
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'skills',
      label: 'Jump to Architecture & Skills',
      hint: 'Section',
      icon: ArrowRight,
      run: () => {
        onClose();
        document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    ...PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect Architecture: ${p.title}`,
      hint: p.category,
      icon: Cpu,
      run: () => {
        onClose();
        onInspectProject(p);
      },
    })),
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 p-4 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="w-full max-w-lg bg-[#0B111E] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800">
              <Search className="w-4 h-4 text-emerald-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, open resume, ask AI..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-6">No matching commands.</p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm text-slate-200 hover:bg-slate-800/80 hover:text-emerald-300 transition-colors"
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
