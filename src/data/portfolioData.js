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
      'Built a full-stack restaurant POS featuring multi-floor table management, live takeaway & dine-in billing, 103+ item menu catalog with Veg/Non-Veg filters, expense tracking, and daily POS backup.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    githubUrl: 'https://github.com/restoraposbilling-glitch/feast-x-cafe-pos',
    liveUrl: null,
    screenshots: [
      { label: 'Tables', src: '/projects/restora-tables.jpg' },
      { label: 'POS Billing', src: '/projects/restora-billing.jpg' },
      { label: 'Products', src: '/projects/restora-products.jpg' },
      { label: 'Expenses', src: '/projects/restora-expenses.jpg' },
    ],
    architecture: {
      overview:
        'Designed for high-throughput cafe counters where multi-floor table occupancy, takeaway KOTs, menu catalog management, and daily local backups stay synchronized without page reloads.',
      flow: [
        'React POS Terminal dispatches table, takeaway & delivery orders via REST APIs',
        'Node.js / Express middleware validates RBAC staff tokens (Admin / Owner vs Cashier)',
        'PostgreSQL stores normalized order items, tax/packaging rules, products & expenses',
        '1-click daily POS backup & restore safeguard keeps counter operations resilient',
      ],
      highlights: [
        'Multi-floor table status board (Ground Floor AC Hall & 1st Floor Mezzanine)',
        'Fast POS Billing with Veg/Non-Veg filters, held orders & Send to Kitchen',
        '103+ item product catalog & daily expense tracking with net profit view',
      ],
    },
  },
  {
    id: 'fabric-care',
    title: 'Fabric Care — Laundry Operations',
    category: 'Full-Stack & POS',
    tagline: '5-stage laundry operations & billing platform',
    description:
      'Designed and built a complete laundry operations workspace with daily financial summary, 5-stage sequential order workflow (Intake → Wash → Iron → Ready → Done), dues collection, and staff management.',
    stack: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/fabwebsoft-lang/fabric-care',
    liveUrl: null,
    screenshots: [
      { label: 'Overview', src: '/projects/fabric-overview.jpg' },
      { label: 'Active Process', src: '/projects/fabric-workflow.jpg' },
    ],
    architecture: {
      overview:
        'A production laundry operations dashboard engineered to track garment lifecycles across a 5-stage sequential pipeline while giving shop owners live visibility into sales, dues, and workload.',
      flow: [
        'Overview workspace aggregates Sales (Billed), Collected Today, Pending Dues & In-Shop Workload',
        'Active Laundry Workflow tracks every order across Collect → Wash → Ironing → Delivery → Payment',
        'Stage filter pills & instant order/customer search keep counter staff fast',
        'Deployed on Vercel edge network for sub-second load times on shop desktops',
      ],
      highlights: [
        '5-stage visual progress tracker on every active customer order card',
        'Live financial KPIs for Cash/UPI collections and pending balance dues',
        'Modular workspace with Staff Management, Products, Customers & Expenses',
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
      'Designed, developed, and shipped real-world retail POS and local commerce software (Restora POS, Fabric Care, Veggiesmart, Azeez Mart POS) handling live order state, thermal receipt printing, and role-based inventory control.',
  },
  {
    title: 'B.E. / B.Tech in Computer Science Engineering',
    badge: 'Chennai, Tamil Nadu, India',
    accent: 'slate',
    description:
      'Graduated with strong foundations in Data Structures, Relational Database Management Systems, Operating Systems, and Software Engineering.',
  },
];
