// PeakLine Web Static Content & Data

const pricingTiers = {
  inr: [
    {
      name: 'Starter',
      badge: 'Local Presence',
      price: '₹4,999',
      suffix: '/ one-time · 50% lock / 50% delivery',
      desc: 'Fast mobile-first single-page site, services showcase, Google Maps & WhatsApp integration.',
      features: [
        'Single-Page Responsive Build',
        'Services & Gallery Showcase',
        'Local SEO, AEO & GEO Basics'
      ],
      cta: 'Start Starter Build',
      featured: false
    },
    {
      name: 'Business Growth',
      badge: 'Most Popular',
      price: '₹9,999',
      suffix: '/ one-time · 50% lock / 50% delivery',
      desc: 'Up to 4 pages, walkthrough media, instant estimator/booking tool, and search schema.',
      features: [
        'Up to 4 Pages + 1 Walkthrough Video',
        'Instant Estimator or Live Slot Tool',
        'SEO + AEO FAQ + GEO Local Schema'
      ],
      cta: 'Start Growth Build',
      featured: true
    },
    {
      name: 'Conversion Pro & Flagship',
      badge: '₹16,999 – ₹55,000',
      price: '₹16,999',
      suffix: '+ (Brand ₹27,999 · Flagship ₹55,000)',
      desc: 'Multi-step lead/booking flows, 3D showcases, AI concierge, and care plans.',
      features: [
        'Multi-Step Booking & Smart Tools',
        '3D Elements & Bilingual Toggle Option',
        'Flagship ₹55,000 + ₹5,500/mo Option'
      ],
      cta: 'Request Custom Scope',
      featured: false
    }
  ],
  usd: [
    {
      name: 'Tier 1 Starter Launch',
      badge: 'Global Launch',
      price: '$250–$400',
      suffix: 'setup (+$59/mo optional care)',
      desc: 'Domain setup, mobile-responsive core pages, inquiry & contact flow, and foundational SEO/AEO/GEO.',
      features: [
        'Domain & Core Pages Setup',
        'Inquiry & Direct Contact Flow',
        'Search, Answer & GEO Schema'
      ],
      cta: 'Start Tier 1 Launch',
      featured: false
    },
    {
      name: 'Tier 2 Business Growth',
      badge: 'Most Popular',
      price: '$600–$900',
      suffix: 'setup (+$89/mo optional care)',
      desc: 'Multi-section interactive UI, online booking/quote flow, showcase gallery, and performance tuning.',
      features: [
        'Interactive UI & Booking/Quote Flow',
        'Showcase Gallery & Speed Optimization',
        'Full SEO, AEO & GEO Structure'
      ],
      cta: 'Start Tier 2 Growth',
      featured: true
    },
    {
      name: 'Tier 3 Pro+AI & Tier 4 Flagship',
      badge: '$1,000 – $1,500+',
      price: '$1,000–$1,400',
      suffix: 'Pro+AI · $1,500+ Flagship',
      desc: '24/7 AI chat assistant, automated lead capture, 3D/spatial experiences, and priority management.',
      features: [
        '24/7 AI Assistant & Lead Automation',
        'Spatial / 3D & Custom Brand Platform',
        'Optional $129/mo or $199/mo Care'
      ],
      cta: 'Book Global Build',
      featured: false
    }
  ]
};

// Interactive 3D Sandboxes Data
const sandboxes = [
  {
    title: 'Orbit SaaS Spatial Hub',
    tag: '3D Dashboard',
    page: 1,
    summary: 'Floating telemetry cards, depth parallax, and dark-surface command widgets.'
  },
  {
    title: 'Aether Estates Virtual Tour',
    tag: 'Real Estate',
    page: 1,
    summary: 'Interactive room waypoints, lighting presets, and floorplan hotspots.'
  },
  {
    title: 'Veloce Motorsport Configurator',
    tag: 'Automotive',
    page: 1,
    summary: 'Real-time chassis finish switcher, wheel inspection, and speed metrics.'
  },
  {
    title: 'Lumina Retail Showroom',
    tag: 'Commerce',
    page: 2,
    summary: '360° product pedestal view with instant material and finish states.'
  },
  {
    title: 'Kinetix Studio Showreel',
    tag: 'Creative Agency',
    page: 2,
    summary: 'Scroll-scrubbed spatial transitions and interactive case study decks.'
  },
  {
    title: 'Pulse FinTech Vault',
    tag: 'FinTech',
    page: 2,
    summary: 'Multi-currency yield visualizer with crisp obsidian-surface cards.'
  }
];

// Architecture & Stack Switcher Data
const tabContent = {
  threejs: {
    badge: 'Spatial Core',
    title: 'Interactive WebGL & Three.js Scenes',
    desc: 'Custom camera rigs, real-time lighting, procedural meshes, and responsive fallback states tuned for smooth frame pacing across desktop and mobile viewports.'
  },
  motion: {
    badge: 'Choreography & Glass',
    title: 'GSAP Timelines & Obsidian-Glass UI',
    desc: 'Precision micro-interactions, responsive tactile feedback, scroll-triggered reveals, and layered translucent dark surfaces.'
  },
  fullstack: {
    badge: 'SEO · AEO · GEO & Cloud',
    title: 'Search Architecture, Schema & Deployment',
    desc: 'Structured JSON-LD for search engines, answer engines, and generative AI engines, paired with responsive hosting and direct WhatsApp, email, and Instagram leads.'
  }
};