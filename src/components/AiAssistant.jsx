import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Settings,
  RotateCcw,
  X,
  Mic,
  Send,
  Square,
  ExternalLink,
} from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolioData';

const AI_KEY_STORAGE = 'ashfag_portfolio_gemini_key';
const AI_VOICE_STORAGE = 'ashfag_portfolio_voice_name';
const AI_RATE_STORAGE = 'ashfag_portfolio_voice_rate';

const PORTFOLIO_CONTEXT = `You are Ashfag AI, the portfolio assistant for ${PROFILE.name}.
Answer concisely, accurately, and professionally based on his portfolio:
- Role: ${PROFILE.role}
- Location: ${PROFILE.location}
- Status: ${PROFILE.status}
- Email: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
- Education: B.E. / B.Tech in Computer Science Engineering (Chennai, Tamil Nadu, India)
- Skills: React, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Node.js, Express, Python, PostgreSQL, MySQL, SQLite, REST APIs, Airbyte Custom YAML Connectors, Docker, Kubernetes (kind), WSL 2 / Linux, Git, Vercel.
- Projects:
  1. Feast X Cafe (Restora POS): Full-stack restaurant POS (React, Node.js, PostgreSQL, REST APIs).
  2. Veggiesmart (Azeez Mart): Hyperlocal grocery delivery PWA (React, Express, SQLite). Live: https://veggiesmart.onrender.com
  3. Fabric Care: Service workflow & order tracking web app (React, JavaScript ES6+, Vercel).
  4. DV360 & MySQL-to-PostgreSQL ETL Pipelines: Custom Airbyte YAML connectors on Docker & Kubernetes (kind).
Keep answers under 110 words unless asked for details.`;

const KNOWLEDGE_RULES = [
  {
    keywords: ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'],
    reply:
      "Hi! I'm **Ashfag AI**, Mohamed Ashfag A's voice-enabled portfolio assistant. Ask me about his **projects**, **tech stack**, **Airbyte ETL pipelines**, **experience**, or **contact details**.",
    actions: [
      { label: 'Explore Projects', type: 'scroll', target: '#projects' },
      { label: 'View Resume', type: 'resume' },
    ],
  },
  {
    keywords: ['restora', 'feast', 'cafe', 'pos', 'restaurant', 'billing', 'kot'],
    reply:
      '**Feast X Cafe (Restora POS)** is a full-stack restaurant POS built with `React`, `Node.js`, `PostgreSQL`, and `REST APIs`. It features live table occupancy tracking, kitchen order ticket syncing, role-based staff access control, and 80mm thermal receipt printing.',
    actions: [{ label: 'Inspect Architecture', type: 'project', projectId: 'restora-pos' }],
  },
  {
    keywords: ['veggie', 'veggiesmart', 'azeez', 'grocery', 'delivery', 'pwa', 'cod'],
    reply:
      '**Veggiesmart (Azeez Mart)** is a hyperlocal vegetable ordering and delivery platform built with `React`, `Express`, `SQLite`, and `PWA`. It includes mobile number auth, delivery zone routing, Cash-on-Delivery checkout, and an owner CRUD dashboard.',
    actions: [
      { label: 'Inspect Architecture', type: 'project', projectId: 'veggiesmart' },
      { label: 'Live Demo', type: 'url', url: 'https://veggiesmart.onrender.com' },
    ],
  },
  {
    keywords: ['fabric', 'care', 'laundry', 'garment', 'service'],
    reply:
      '**Fabric Care** is a responsive service workflow and order tracking web app built with `JavaScript (ES6+)`, `React`, `CSS3`, and deployed on `Vercel`. It tracks orders cleanly from intake to processing and pickup.',
    actions: [{ label: 'Inspect Architecture', type: 'project', projectId: 'fabric-care' }],
  },
  {
    keywords: ['dv360', 'airbyte', 'etl', 'elt', 'pipeline', 'yaml', 'kubernetes', 'kind', 'docker', 'mysql'],
    reply:
      'For **Data Engineering**, Ashfag built custom `Airbyte` YAML connectors running on `Docker` and `Kubernetes (kind)` to ingest **Google DV360** streams (Advertiser, Campaign, Floodlight) with OAuth2 refresh, alongside incremental **MySQL-to-PostgreSQL** replication.',
    actions: [{ label: 'Inspect ETL Architecture', type: 'project', projectId: 'dv360-etl' }],
  },
  {
    keywords: ['stack', 'skill', 'tech', 'language', 'framework', 'database', 'frontend', 'backend', 'devops'],
    reply:
      'Ashfag works across 3 core layers:\n• **Frontend:** `React`, `JavaScript ES6+`, `Tailwind CSS`, `HTML5/CSS3`\n• **Backend & DB:** `Node.js`, `Express`, `Python`, `PostgreSQL`, `MySQL`, `SQLite`, `REST APIs`\n• **Data & DevOps:** `Airbyte (YAML)`, `Docker`, `Kubernetes (kind)`, `Linux/WSL 2`, `Git`, `Vercel`',
    actions: [{ label: 'View Skills Matrix', type: 'scroll', target: '#skills' }],
  },
  {
    keywords: ['project', 'work', 'built', 'portfolio', 'shipped'],
    reply:
      'Ashfag has shipped **4+ production systems**:\n1. **Feast X Cafe (Restora POS)** — Restaurant POS\n2. **Veggiesmart (Azeez Mart)** — Hyperlocal Grocery PWA\n3. **Fabric Care** — Service Order Tracking\n4. **DV360 & MySQL-to-PostgreSQL ETL** — Custom Airbyte Pipelines',
    actions: [{ label: 'Jump to Projects', type: 'scroll', target: '#projects' }],
  },
  {
    keywords: ['experience', 'background', 'education', 'degree', 'college', 'btech', 'be', 'trainee'],
    reply:
      'Ashfag holds a **B.E. / B.Tech in Computer Science Engineering** (Chennai, India). He has hands-on experience as a **Data Engineering Trainee / Developer** (Airbyte, DV360, Kubernetes) and as an **Independent Full-Stack Product Builder**.',
    actions: [
      { label: 'View Timeline', type: 'scroll', target: '#experience' },
      { label: 'Open Resume', type: 'resume' },
    ],
  },
  {
    keywords: ['resume', 'cv', 'pdf', 'download'],
    reply: "You can view and print or save Ashfag's **ATS-ready single-page resume** directly from this portfolio!",
    actions: [{ label: 'Open ATS Resume', type: 'resume' }],
  },
  {
    keywords: ['hire', 'available', 'contact', 'email', 'reach', 'github', 'linkedin', 'location', 'where', 'chennai'],
    reply:
      'Ashfag is based in **Chennai / Periyakulam, Tamil Nadu, India** and is **available** for Software Developer & Data Engineering roles.\n\nEmail: `asfaq94.md@gmail.com`',
    actions: [
      { label: 'Copy Email', type: 'copyEmail' },
      { label: 'Contact Form', type: 'scroll', target: '#contact' },
    ],
  },
];

function rankVoices(voices) {
  const score = (v) => {
    const name = v.name.toLowerCase();
    let s = 0;
    if (name.includes('google us english')) s += 100;
    else if (name.includes('google uk english female')) s += 95;
    else if (name.includes('google uk english male')) s += 90;
    else if (name.includes('google') && v.lang.startsWith('en')) s += 85;
    else if (name.includes('google')) s += 70;
    else if (/natural|aria|jenny|guy|samantha/i.test(name) && v.lang.startsWith('en')) s += 60;
    else if (v.lang.startsWith('en')) s += 30;
    return s;
  };
  return [...voices].sort((a, b) => score(b) - score(a));
}

function cleanTextForSpeech(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[•]/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatMessageHtml(text) {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(
      /`([^`]+)`/g,
      '<code class="font-mono text-[11px] text-emerald-300 bg-slate-950/90 px-1.5 py-0.5 rounded border border-slate-800">$1</code>'
    )
    .replace(/\n/g, '<br>');
}

export function AiAssistant({
  isOpen,
  onToggle,
  onClose,
  onOpenResume,
  onCopyEmail,
  onInspectProject,
  showToast,
}) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  const [voices, setVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState(
    () => localStorage.getItem(AI_VOICE_STORAGE) || ''
  );
  const [speechRate, setSpeechRate] = useState(
    () => parseFloat(localStorage.getItem(AI_RATE_STORAGE) || '1.02')
  );
  const [geminiKey, setGeminiKey] = useState(
    () => localStorage.getItem(AI_KEY_STORAGE) || ''
  );

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Load and prioritize Google Voices
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (!available.length) return;
      const sorted = rankVoices(available);
      setVoices(sorted);

      const saved = localStorage.getItem(AI_VOICE_STORAGE);
      if (saved && sorted.some((v) => v.name === saved)) {
        setSelectedVoiceName(saved);
      } else if (sorted[0]) {
        setSelectedVoiceName(sorted[0].name);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, []);

  // Initialize welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text: "Hi! I'm **Ashfag AI**. Ask me anything by typing or using the **Mic** — I'll answer and read it aloud with Google Voice.",
          actions: [
            { label: 'View ATS Resume', type: 'resume' },
            { label: 'Copy Email', type: 'copyEmail' },
          ],
        },
      ]);
    }
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const speakText = (text, force = false) => {
    if (!('speechSynthesis' in window)) return;
    if (!voiceEnabled && !force) return;

    stopSpeech();
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    const chosen =
      voices.find((v) => v.name === selectedVoiceName) ||
      voices.find((v) => v.name.toLowerCase().includes('google') && v.lang.startsWith('en')) ||
      voices[0];

    if (chosen) utterance.voice = chosen;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next) {
      stopSpeech();
      showToast('Voice read-aloud muted');
    } else {
      showToast('Google Voice read-aloud enabled');
    }
  };

  const handleMic = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Voice input is not supported in this browser');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    stopSpeech();
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setIsListening(true);
    rec.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
      if (event.results[event.results.length - 1].isFinal) {
        const finalText = transcript.trim();
        if (finalText) {
          setTimeout(() => sendMessage(finalText), 150);
        }
      }
    };
    rec.onerror = () => showToast('Could not capture voice — please try again');
    rec.onend = () => setIsListening(false);
    rec.start();
  };

  const getLocalResponse = (query) => {
    const q = query.toLowerCase();
    let best = null;
    let bestScore = 0;

    for (const rule of KNOWLEDGE_RULES) {
      let score = 0;
      for (const kw of rule.keywords) {
        if (q.includes(kw)) score += kw.length > 4 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = rule;
      }
    }

    if (best) return { reply: best.reply, actions: best.actions || [] };

    return {
      reply:
        "I can help with Mohamed Ashfag A's **projects** (Restora POS, Veggiesmart, Fabric Care, DV360 ETL), **technical skills**, **experience**, or **contact details**.",
      actions: [
        { label: 'Explore Projects', type: 'scroll', target: '#projects' },
        { label: 'Open Resume', type: 'resume' },
      ],
    };
  };

  const fetchGemini = async (query, apiKey) => {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: PORTFOLIO_CONTEXT }] },
        contents: [{ role: 'user', parts: [{ text: query }] }],
        generationConfig: { temperature: 0.5, maxOutputTokens: 260 },
      }),
    });
    if (!res.ok) throw new Error('Gemini API error');
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty Gemini response');
    return text;
  };

  const sendMessage = async (prefilled) => {
    const text = (prefilled !== undefined ? prefilled : input).trim();
    if (!text) return;

    if (prefilled === undefined) setInput('');
    stopSpeech();

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const savedKey = localStorage.getItem(AI_KEY_STORAGE);
    if (savedKey) {
      try {
        const reply = await fetchGemini(text, savedKey);
        setIsTyping(false);
        setMessages((prev) => [...prev, { id: `b-${Date.now()}`, sender: 'bot', text: reply }]);
        speakText(reply);
        return;
      } catch {
        // Fallback to built-in knowledge engine
      }
    }

    setTimeout(() => {
      const { reply, actions } = getLocalResponse(text);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: reply, actions },
      ]);
      speakText(reply);
    }, 360);
  };

  const handleAction = (action) => {
    if (action.type === 'resume') onOpenResume();
    else if (action.type === 'copyEmail') onCopyEmail();
    else if (action.type === 'scroll') {
      document.querySelector(action.target)?.scrollIntoView({ behavior: 'smooth' });
    } else if (action.type === 'project') {
      const proj = PROJECTS.find((p) => p.id === action.projectId);
      if (proj) onInspectProject(proj);
    }
  };

  const handleSaveSettings = () => {
    if (geminiKey.trim()) {
      localStorage.setItem(AI_KEY_STORAGE, geminiKey.trim());
    } else {
      localStorage.removeItem(AI_KEY_STORAGE);
    }
    if (selectedVoiceName) localStorage.setItem(AI_VOICE_STORAGE, selectedVoiceName);
    localStorage.setItem(AI_RATE_STORAGE, String(speechRate));
    setShowSettings(false);
    showToast('AI & Google Voice settings saved');
  };

  const handleClear = () => {
    stopSpeech();
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: "Chat cleared! Ask me anything about Mohamed Ashfag A's **projects**, **skills**, or **availability**.",
        actions: [{ label: 'View ATS Resume', type: 'resume' }],
      },
    ]);
    showToast('Conversation cleared');
  };

  const isGeminiActive = Boolean(localStorage.getItem(AI_KEY_STORAGE));

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Ashfag AI Portfolio Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="flex flex-col w-[calc(100vw-2rem)] sm:w-96 h-[74vh] max-h-[580px] bg-[#0B111E]/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-slate-950 shadow-md shadow-emerald-500/20">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-white leading-none">Ashfag AI</h3>
                    <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                      {isGeminiActive ? 'GEMINI LIVE' : 'SMART BOT'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                    {isSpeaking ? (
                      <>
                        <span className="flex items-end gap-0.5 h-3">
                          <span className="w-0.5 h-3 bg-emerald-400 rounded-full voice-bar" />
                          <span
                            className="w-0.5 h-3 bg-cyan-400 rounded-full voice-bar"
                            style={{ animationDelay: '0.15s' }}
                          />
                          <span
                            className="w-0.5 h-3 bg-emerald-400 rounded-full voice-bar"
                            style={{ animationDelay: '0.3s' }}
                          />
                        </span>
                        <span className="text-emerald-300">Speaking...</span>
                      </>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                        <span>Google Voice Ready</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {isSpeaking && (
                  <button
                    type="button"
                    onClick={stopSpeech}
                    title="Stop speaking"
                    className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/15 transition-colors"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleToggleVoice}
                  title="Toggle Google Voice read-aloud"
                  aria-label="Toggle voice output"
                  className={`p-1.5 rounded-lg hover:bg-slate-800 transition-colors ${
                    voiceEnabled ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings((s) => !s)}
                  title="Voice & Gemini API settings"
                  aria-label="AI Settings"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  title="Clear conversation"
                  aria-label="Clear chat"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    onClose();
                  }}
                  aria-label="Close AI Assistant"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Voice & Gemini Settings Drawer */}
            <AnimatePresence>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden bg-slate-900 border-b border-slate-800"
                >
                  <div className="p-3.5 space-y-2.5 text-xs">
                    <div>
                      <label className="block text-[11px] font-mono text-emerald-300 mb-1">
                        Google Voice Selection
                      </label>
                      <div className="flex gap-1.5">
                        <select
                          value={selectedVoiceName}
                          onChange={(e) => setSelectedVoiceName(e.target.value)}
                          className="flex-1 px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-400"
                        >
                          {voices.length === 0 ? (
                            <option value="">Default System Voice</option>
                          ) : (
                            voices.map((v) => (
                              <option key={`${v.name}-${v.lang}`} value={v.name}>
                                {v.name} ({v.lang})
                              </option>
                            ))
                          )}
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(
                              "Hi, I am Ashfag AI. I can walk you through Mohamed Ashfag's full-stack and data engineering work.",
                              true
                            )
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 shrink-0"
                        >
                          Test
                        </button>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                        <span>Speech Speed</span>
                        <span className="font-mono text-cyan-300">{speechRate.toFixed(2)}x</span>
                      </div>
                      <input
                        type="range"
                        min="0.85"
                        max="1.25"
                        step="0.05"
                        value={speechRate}
                        onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                        className="w-full accent-emerald-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">
                        Optional Gemini API Key (browser-only)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="password"
                          value={geminiKey}
                          onChange={(e) => setGeminiKey(e.target.value)}
                          placeholder="AIza... (leave empty for Smart Bot)"
                          className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                        />
                        <button
                          type="button"
                          onClick={handleSaveSettings}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start'}
                >
                  {msg.sender === 'user' ? (
                    <div
                      className="max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-xs sm:text-sm bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-medium shadow-sm"
                      dangerouslySetInnerHTML={{ __html: formatMessageHtml(msg.text) }}
                    />
                  ) : (
                    <div className="max-w-[90%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs sm:text-sm bg-slate-900/95 text-slate-200 border border-slate-800 leading-relaxed">
                      <div dangerouslySetInnerHTML={{ __html: formatMessageHtml(msg.text) }} />
                      {msg.actions?.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {msg.actions.map((a) =>
                            a.type === 'url' ? (
                              <a
                                key={a.label}
                                href={a.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 inline-flex items-center gap-1"
                              >
                                <span>{a.label}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <button
                                key={a.label}
                                type="button"
                                onClick={() => handleAction(a)}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-800 text-cyan-300 border border-slate-700 hover:bg-slate-700"
                              >
                                {a.label}
                              </button>
                            )
                          )}
                        </div>
                      )}
                      <div className="mt-2 pt-1.5 border-t border-slate-800/70 flex items-center justify-end gap-2.5">
                        <button
                          type="button"
                          onClick={() => speakText(msg.text, true)}
                          className="text-[10px] font-mono text-slate-400 hover:text-emerald-300 inline-flex items-center gap-1"
                        >
                          <Volume2 className="w-3 h-3" />
                          <span>Read</span>
                        </button>
                        <button
                          type="button"
                          onClick={stopSpeech}
                          className="text-[10px] font-mono text-slate-500 hover:text-rose-300"
                        >
                          Stop
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-slate-900/95 border border-slate-800 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompt Chips */}
            <div className="px-3 py-2 border-t border-slate-800/80 bg-slate-950/60 flex gap-1.5 overflow-x-auto">
              {[
                { label: 'Tech stack?', q: 'What is his tech stack?' },
                { label: 'Restora POS', q: 'Tell me about Restora POS' },
                { label: 'Airbyte ETL', q: 'Explain the Airbyte DV360 ETL project' },
                { label: 'Hire / Contact', q: 'Is he available to hire?' },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.q)}
                  className="shrink-0 px-2.5 py-1 rounded-full text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-slate-800 bg-slate-950/90 flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleMic}
                title="Ask by voice"
                aria-label="Ask by voice"
                className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
                  isListening
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/50 animate-pulse'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isListening ? 'Listening... speak now' : 'Ask about projects, skills...'}
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 transition-all shadow-md shadow-emerald-500/15"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={onToggle}
        aria-label="Open Ashfag AI Assistant"
        className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-bold text-xs sm:text-sm shadow-xl shadow-emerald-500/25"
      >
        <Sparkles className="w-5 h-5" />
        <span>Ask Ashfag AI</span>
      </motion.button>
    </div>
  );
}
