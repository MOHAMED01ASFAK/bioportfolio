import React from 'react';

export function ProjectWireframe({ projectId }) {
  switch (projectId) {
    case 'restora-pos':
      return (
        <svg
          viewBox="0 0 400 150"
          className="w-full h-36 rounded-2xl bg-[#070B12] border border-slate-800/90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="14" y="14" width="372" height="122" rx="10" fill="#0B111E" stroke="#1E293B" />
          <rect x="26" y="26" width="215" height="98" rx="8" fill="#0F172A" stroke="#1E293B" />
          <rect
            x="36"
            y="36"
            width="58"
            height="34"
            rx="6"
            fill="#10B981"
            fillOpacity="0.16"
            stroke="#10B981"
            strokeOpacity="0.6"
          />
          <text x="47" y="57" fill="#6EE7B7" fontFamily="monospace" fontSize="10" fontWeight="bold">
            TBL-01
          </text>
          <rect
            x="104"
            y="36"
            width="58"
            height="34"
            rx="6"
            fill="#06B6D4"
            fillOpacity="0.14"
            stroke="#06B6D4"
            strokeOpacity="0.5"
          />
          <text x="115" y="57" fill="#67E8F9" fontFamily="monospace" fontSize="10" fontWeight="bold">
            TBL-02
          </text>
          <rect x="172" y="36" width="58" height="34" rx="6" fill="#1E293B" stroke="#334155" />
          <text x="183" y="57" fill="#94A3B8" fontFamily="monospace" fontSize="10">
            TBL-03
          </text>
          <rect x="36" y="80" width="194" height="32" rx="6" fill="#1E293B" fillOpacity="0.6" />
          <text x="48" y="100" fill="#CBD5E1" fontFamily="monospace" fontSize="10">
            LIVE KOT SYNC • RBAC ACTIVE
          </text>
          <rect x="252" y="26" width="122" height="98" rx="8" fill="#0F172A" stroke="#1E293B" />
          <line x1="264" y1="42" x2="340" y2="42" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <line x1="264" y1="56" x2="358" y2="56" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <line x1="264" y1="68" x2="346" y2="68" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
          <rect x="264" y="92" width="98" height="22" rx="5" fill="#10B981" />
          <text x="282" y="106" fill="#022C22" fontFamily="monospace" fontSize="9" fontWeight="bold">
            PRINT BILL
          </text>
        </svg>
      );

    case 'veggiesmart':
      return (
        <svg
          viewBox="0 0 400 150"
          className="w-full h-36 rounded-2xl bg-[#070B12] border border-slate-800/90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="14" y="14" width="372" height="122" rx="10" fill="#0B111E" stroke="#1E293B" />
          <rect
            x="34"
            y="22"
            width="110"
            height="106"
            rx="12"
            fill="#0F172A"
            stroke="#10B981"
            strokeOpacity="0.5"
          />
          <rect x="46" y="34" width="86" height="16" rx="4" fill="#10B981" fillOpacity="0.18" />
          <text x="53" y="45" fill="#6EE7B7" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
            VEGGIESMART PWA
          </text>
          <rect x="46" y="58" width="38" height="32" rx="5" fill="#1E293B" />
          <rect x="92" y="58" width="40" height="32" rx="5" fill="#1E293B" />
          <rect x="46" y="98" width="86" height="18" rx="5" fill="#06B6D4" />
          <text x="61" y="110" fill="#083344" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
            COD ORDER
          </text>
          <path d="M156 75H194" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="206" y="28" width="162" height="94" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="220" y="48" fill="#E2E8F0" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
            OWNER CRUD &amp; ZONES
          </text>
          <rect x="220" y="58" width="134" height="16" rx="4" fill="#1E293B" />
          <text x="228" y="69" fill="#94A3B8" fontFamily="monospace" fontSize="8.5">
            • Mobile Auth Verified
          </text>
          <rect x="220" y="80" width="134" height="16" rx="4" fill="#1E293B" />
          <text x="228" y="91" fill="#6EE7B7" fontFamily="monospace" fontSize="8.5">
            • Live Stock Synced
          </text>
        </svg>
      );

    case 'fabric-care':
      return (
        <svg
          viewBox="0 0 400 150"
          className="w-full h-36 rounded-2xl bg-[#070B12] border border-slate-800/90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="14" y="14" width="372" height="122" rx="10" fill="#0B111E" stroke="#1E293B" />
          <rect x="28" y="28" width="104" height="94" rx="8" fill="#0F172A" stroke="#334155" />
          <text x="40" y="48" fill="#38BDF8" fontFamily="monospace" fontSize="9" fontWeight="bold">
            01. INTAKE
          </text>
          <rect x="40" y="58" width="80" height="22" rx="4" fill="#1E293B" />
          <rect x="40" y="86" width="80" height="22" rx="4" fill="#1E293B" />
          <rect
            x="148"
            y="28"
            width="104"
            height="94"
            rx="8"
            fill="#0F172A"
            stroke="#06B6D4"
            strokeOpacity="0.5"
          />
          <text x="160" y="48" fill="#67E8F9" fontFamily="monospace" fontSize="9" fontWeight="bold">
            02. PROCESS
          </text>
          <rect x="160" y="58" width="80" height="22" rx="4" fill="#06B6D4" fillOpacity="0.15" />
          <rect
            x="268"
            y="28"
            width="104"
            height="94"
            rx="8"
            fill="#0F172A"
            stroke="#10B981"
            strokeOpacity="0.5"
          />
          <text x="280" y="48" fill="#6EE7B7" fontFamily="monospace" fontSize="9" fontWeight="bold">
            03. READY
          </text>
          <rect x="280" y="58" width="80" height="22" rx="4" fill="#10B981" fillOpacity="0.18" />
        </svg>
      );

    case 'dv360-etl':
    default:
      return (
        <svg
          viewBox="0 0 400 150"
          className="w-full h-36 rounded-2xl bg-[#070B12] border border-slate-800/90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="14" y="14" width="372" height="122" rx="10" fill="#0B111E" stroke="#1E293B" />
          <rect
            x="26"
            y="28"
            width="96"
            height="38"
            rx="7"
            fill="#0F172A"
            stroke="#06B6D4"
            strokeOpacity="0.6"
          />
          <text x="38" y="46" fill="#67E8F9" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
            GOOGLE DV360
          </text>
          <text x="38" y="58" fill="#94A3B8" fontFamily="monospace" fontSize="7.5">
            REST / OAuth2
          </text>
          <rect
            x="26"
            y="82"
            width="96"
            height="38"
            rx="7"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeOpacity="0.6"
          />
          <text x="38" y="100" fill="#7DD3FC" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
            MYSQL SOURCE
          </text>
          <text x="38" y="112" fill="#94A3B8" fontFamily="monospace" fontSize="7.5">
            Incremental
          </text>
          <path d="M122 47H154M122 101H154" stroke="#10B981" strokeWidth="2" />
          <rect x="154" y="34" width="102" height="80" rx="8" fill="#10B981" fillOpacity="0.12" stroke="#10B981" />
          <text x="168" y="62" fill="#6EE7B7" fontFamily="monospace" fontSize="9.5" fontWeight="bold">
            AIRBYTE YAML
          </text>
          <text x="168" y="77" fill="#CBD5E1" fontFamily="monospace" fontSize="8">
            Docker + kind
          </text>
          <text x="168" y="91" fill="#94A3B8" fontFamily="monospace" fontSize="7.5">
            K8s Cluster
          </text>
          <path d="M256 74H284" stroke="#10B981" strokeWidth="2" />
          <rect
            x="284"
            y="42"
            width="90"
            height="64"
            rx="8"
            fill="#0F172A"
            stroke="#A78BFA"
            strokeOpacity="0.7"
          />
          <text x="295" y="69" fill="#C4B5FD" fontFamily="monospace" fontSize="9" fontWeight="bold">
            POSTGRESQL
          </text>
          <text x="295" y="83" fill="#94A3B8" fontFamily="monospace" fontSize="7.5">
            Warehouse
          </text>
        </svg>
      );
  }
}
