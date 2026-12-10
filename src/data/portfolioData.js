export const PROFILE = {
  name: 'Mohamed Ashfag A',
  brand: 'ashfag.dev',
  initials: 'MA.',
  role: 'Full-Stack Software Developer & Data Engineer',
  location: 'Chennai / Periyakulam, India',
  email: 'asfaq94.md@gmail.com',
  github: 'https://github.com/MOHAMED01ASFAK',
  linkedin: 'https://www.linkedin.com/in/mohamed-ashfag-a-54715521b/',
  status: 'Available for Software Developer & Data Engineering Roles',
  summary:
    'Computer Science Engineer based in Tamil Nadu, India. I build production POS platforms, local commerce applications, and automated cloud-to-warehouse data pipelines.',
};

export const PROJECTS = [
  {
    id: 'restora-pos',
    title: 'Feast X Cafe (Restora POS)',
    category: 'Full-Stack & POS',
    tagline: 'Real-time restaurant & cafe point-of-sale system',
    description:
      'Built a full-stack restaurant POS featuring dynamic table management, live order syncing, role-based staff access control, and thermal-ready printable billing.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    githubUrl: 'https://github.com/restoraposbilling-glitch/feast-x-cafe-pos',
    liveUrl: null,
    architecture: {
      overview:
        'Designed for high-throughput cafe counters where table occupancy, kitchen order tickets (KOT), and split thermal receipts must stay synchronized without page reloads.',
      flow: [
        'React POS Terminal dispatches table & item mutations via REST APIs',
        'Node.js / Express middleware validates RBAC staff tokens (Cashier vs Admin)',
        'PostgreSQL stores normalized order items, tax rules & itemized invoice logs',
        'Thermal print stylesheet formats 80mm receipt output with zero layout drift',
      ],
      highlights: [
        'Zero-latency table status board (Available, Occupied, Billing)',
        'Role-based access control protecting void/discount actions',
        'Normalized PostgreSQL schema preventing partial bill writes',
      ],
    },
  },
  {
    id: 'veggiesmart',
    title: 'Veggiesmart (Azeez Mart)',
    category: 'Mobile & Commerce',
    tagline: 'Hyperlocal vegetable ordering & delivery platform',
    description:
      'Engineered a customer-facing grocery delivery app with mobile number authentication, role-separated owner inventory CRUD, delivery zone routing, and COD order workflows.',
    stack: ['React', 'Express', 'SQLite', 'PWA / Android'],
    githubUrl: 'https://github.com/MOHAMED01ASFAK/Veggiesmart',
    liveUrl: 'https://veggiesmart.onrender.com',
    architecture: {
      overview:
        'Tailored for regional fresh produce retail, pairing a frictionless mobile-first storefront with a dedicated store-owner catalog and order dispatch console.',
      flow: [
        'Customer authenticates via mobile number & selects local delivery zone',
        'React PWA renders real-time unit pricing (kg/g) & cart weight calculations',
        'Express backend commits Cash-on-Delivery (COD) orders into SQLite',
        'Store Owner portal manages live stock toggles, price updates & dispatch status',
      ],
      highlights: [
        'Lightweight PWA & Android wrapper optimized for low-bandwidth mobile networks',
        'Strict role separation between customer ordering and owner CRUD dashboards',
        'Automated delivery zone validation before checkout confirmation',
      ],
    },
  },
  {
    id: 'fabric-care',
    title: 'Fabric Care',
    category: 'Full-Stack & POS',
    tagline: 'Service workflow & order tracking web platform',
    description:
      'Designed and developed a responsive service management application with structured order tracking, clean UI state management, and fast client-side performance.',
    stack: ['JavaScript (ES6+)', 'React', 'CSS3', 'Vercel'],
    githubUrl: 'https://github.com/fabwebsoft-lang/fabric-care',
    liveUrl: null,
    architecture: {
      overview:
        'A streamlined service operations portal built to track garment/service lifecycles from intake to customer pickup with zero UI clutter.',
      flow: [
        'Modular React component tree manages intake, processing & ready states',
        'Predictable client-side state transitions eliminate stale order views',
        'Responsive CSS3 layout adapts seamlessly across counter tablets and phones',
        'Deployed on Vercel edge network for sub-second initial load times',
      ],
      highlights: [
        'Clean component architecture separating presentation from workflow state',
        'Fast search & status filtering across active service tickets',
        'Zero-config edge deployment pipeline on Vercel',
      ],
    },
  },
  {
    id: 'dv360-etl',
    title: 'DV360 & MySQL-to-PostgreSQL ETL Pipelines',
    category: 'Data Engineering',
    tagline: 'Custom YAML connectors & containerized data synchronization',
    description:
      'Developed custom YAML connectors in Airbyte Connector Builder running on Docker and Kubernetes (kind) to extract Google Display & Video 360 (Advertiser, Campaign, Floodlight) streams and synchronize MySQL databases into PostgreSQL.',
    stack: ['Airbyte', 'YAML', 'Docker', 'Kubernetes (kind)', 'PostgreSQL', 'MySQL'],
    githubUrl: null,
    liveUrl: null,
    architecture: {
      overview:
        'An automated, declarative ELT ingestion architecture designed to extract marketing telemetry from Google DV360 APIs and replicate transactional MySQL tables into an analytical PostgreSQL warehouse.',
      flow: [
        'Custom YAML Connector authored in Airbyte Connector Builder with OAuth2 token refresh',
        'Extracts paginated Advertiser, Campaign & Floodlight streams from Google DV360',
        'Parallel CDC/incremental sync replicates operational MySQL tables',
        'Orchestrated inside Docker & local Kubernetes (kind) cluster into PostgreSQL',
      ],
      highlights: [
        'Declarative YAML pagination, rate-limit backoff & schema normalization',
        'Reproducible containerized deployment via Docker & Kubernetes (kind)',
        'End-to-end validation of row counts and schema evolution in PostgreSQL',
      ],
    },
  },
];

export const SKILL_LAYERS = [
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    accent: 'emerald',
    description:
      'Building snappy, tactile interfaces optimized for fast POS counter workflows and mobile commerce.',
    skills: ['React', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    accent: 'cyan',
    description:
      'Designing ACID-compliant schemas, role-based APIs, and reliable order/inventory transaction engines.',
    skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MySQL', 'SQLite', 'REST APIs'],
  },
  {
    id: 'data',
    title: 'Data Engineering & DevOps',
    accent: 'indigo',
    description:
      'Authoring declarative ELT connectors, containerized Kubernetes clusters, and CI/CD cloud deployments.',
    skills: [
      'Airbyte Custom Connectors',
      'YAML',
      'Docker',
      'Kubernetes (kind)',
      'WSL 2 / Linux',
      'Git',
      'Vercel',
    ],
  },
];

export const TIMELINE = [
  {
    title: 'Data Engineering Trainee / Developer',
    badge: 'ETL & Cloud Pipelines',
    accent: 'emerald',
    description:
      'Built custom Airbyte YAML connectors for Google DV360 streams (Advertiser, Campaign, Floodlight) and MySQL-to-PostgreSQL replication on containerized Kubernetes (kind) environments.',
  },
  {
    title: 'Independent Full-Stack Product Builder',
    badge: 'Production Commerce & POS',
    accent: 'cyan',
    description:
      'Designed, developed, and shipped real-world retail POS and local commerce software (Restora POS, Veggiesmart, Azeez Mart POS) handling live order state, thermal receipt printing, and role-based inventory control.',
  },
  {
    title: 'B.E. / B.Tech in Computer Science Engineering',
    badge: 'Chennai, Tamil Nadu, India',
    accent: 'slate',
    description:
      'Graduated with strong foundations in Data Structures, Relational Database Management Systems, Operating Systems, and Software Engineering.',
  },
];
