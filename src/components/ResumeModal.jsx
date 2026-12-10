import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X } from 'lucide-react';

export function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Modal Action Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-950">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-lg">
                  ATS-Ready Format
                </span>
                <h3 id="resume-modal-title" className="text-sm font-bold text-white">
                  Mohamed_Ashfag_A_Resume.pdf
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Resume Modal"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Crisp Single-Page Printable Resume Document */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-slate-800/50">
              <div
                id="resume-printable-area"
                className="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-xl max-w-3xl mx-auto space-y-6"
              >
                <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950">
                      MOHAMED ASHFAG A
                    </h1>
                    <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                      Full-Stack Software Developer &amp; Data Engineer
                    </p>
                  </div>
                  <div className="text-xs text-slate-700 sm:text-right space-y-0.5 font-mono">
                    <p>Chennai / Periyakulam, Tamil Nadu, India</p>
                    <p>asfaq94.md@gmail.com</p>
                    <p>github.com/MOHAMED01ASFAK</p>
                    <p>linkedin.com/in/mohamed-ashfag-a-54715521b</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Professional Summary
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Computer Science Engineer experienced in designing and shipping production
                    full-stack Point-of-Sale (POS) platforms, hyperlocal commerce applications, and
                    automated cloud-to-warehouse data pipelines using React, Node.js, PostgreSQL,
                    Airbyte, Docker, and Kubernetes.
                  </p>
                </div>

                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                    <p>
                      <strong className="text-slate-900">Frontend:</strong> React, JavaScript
                      (ES6+), HTML5, CSS3, Tailwind CSS, Responsive UI
                    </p>
                    <p>
                      <strong className="text-slate-900">Backend &amp; Databases:</strong> Node.js,
                      Express, Python, PostgreSQL, MySQL, SQLite, REST APIs
                    </p>
                    <p>
                      <strong className="text-slate-900">Data Engineering &amp; DevOps:</strong>{' '}
                      Airbyte (Custom YAML Connectors), Docker, Kubernetes (kind), WSL 2 / Linux,
                      Git, Vercel
                    </p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2.5">
                    Key Projects
                  </h2>
                  <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Feast X Cafe (Restora POS) — Full-Stack Restaurant POS</span>
                        <span className="font-mono text-xs font-normal text-slate-600">
                          React, Node.js, PostgreSQL
                        </span>
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Built a real-time restaurant POS with dynamic table management, live order
                        syncing, role-based staff permissions, and thermal-ready printable billing.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Veggiesmart (Azeez Mart) — Hyperlocal Grocery Delivery App</span>
                        <span className="font-mono text-xs font-normal text-slate-600">
                          React, Express, SQLite, PWA
                        </span>
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Engineered a customer-facing vegetable ordering platform with mobile
                        authentication, owner inventory CRUD, delivery zone routing, and COD
                        workflows.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>DV360 &amp; MySQL-to-PostgreSQL ETL Pipelines</span>
                        <span className="font-mono text-xs font-normal text-slate-600">
                          Airbyte, YAML, Docker, Kubernetes
                        </span>
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Developed custom Airbyte YAML connectors running on Docker and Kubernetes
                        (kind) to ingest Google DV360 (Advertiser, Campaign, Floodlight) streams and
                        replicate MySQL into PostgreSQL.
                      </p>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>Fabric Care — Service Workflow &amp; Order Tracking Platform</span>
                        <span className="font-mono text-xs font-normal text-slate-600">
                          React, JavaScript ES6+, Vercel
                        </span>
                      </div>
                      <p className="mt-0.5 leading-relaxed">
                        Developed a responsive web application for structured order tracking and
                        streamlined client-side workflow management.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                      Experience
                    </h2>
                    <div className="text-xs text-slate-700 space-y-2">
                      <div>
                        <p className="font-bold text-slate-900">
                          Data Engineering Trainee / Developer
                        </p>
                        <p>
                          Built custom Airbyte YAML connectors for Google DV360 &amp;
                          MySQL-to-PostgreSQL sync on Kubernetes.
                        </p>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">
                          Independent Full-Stack Product Builder
                        </p>
                        <p>Shipped Restora POS, Veggiesmart, and Azeez Mart retail software.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                      Education
                    </h2>
                    <div className="text-xs text-slate-700">
                      <p className="font-bold text-slate-900">
                        B.E. / B.Tech in Computer Science Engineering
                      </p>
                      <p className="mt-0.5">Chennai, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
