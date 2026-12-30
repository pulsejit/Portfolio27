export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  clientOrType: string;
  year: string;
  tags: string[];
  metricValue: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  accentHue: string;
  liveUrl?: string;
}

export interface NdaSummary {
  count: string;
  title: string;
  description: string;
  disciplines: {
    role: string;
    detail: string;
  }[];
}

export const SITE_CONFIG = {
  brandMark: "SUBHAJIT",
  fullName: "Subhajit Chatterjee",
  role: "Entrepreneur & Product Builder",
  email: "hello@subhajitchatterjee.com",
  heroHeadline: "Builder of 10+ products, shipping daily, driving revenue.",
  heroSubtext:
    "I'm Subhajit — an entrepreneur working remotely, shipping code and products with and without AI, exploring new directions every day, and turning bold ideas into revenue that helps organizations grow faster.",
  kpis: [
    { value: "10+", label: "Products shipped" },
    { value: "5+", label: "NDA org builds" },
    { value: "100%", label: "Remote & execution-led" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com", key: "instagram" as const },
    { label: "Twitter", href: "https://x.com", key: "twitter" as const },
    { label: "LinkedIn", href: "https://linkedin.com", key: "linkedin" as const },
  ],
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "fsr-studio",
    index: "01",
    title: "FSR Studio — Browser Screen & Camera Studio",
    clientOrType: "Founder / Product, Design & Engineering",
    year: "2026",
    tags: ["WebCodecs", "WebRTC", "IndexedDB", "Studio Editor"],
    metricValue: "60 FPS",
    metricLabel: "Zero-install client-side studio",
    summary:
      "A 100% browser-based screen and camera recorder + non-destructive studio editor running locally with no installs, sign-ups, or watermarks.",
    challenge:
      "Creators and teams had to install heavy desktop apps or pay for cloud-locked recorders just to record crisp 60 FPS demos with flexible camera framing.",
    solution:
      "Engineered a client-side pipeline using WebCodecs, IndexedDB local storage, WebRTC P2P phone-as-webcam QR pairing, zoom keyframes, and watermark-free MP4 export with direct YouTube publishing.",
    deliverables: [
      "Client-Side 60 FPS Recording Engine",
      "Non-Destructive Timeline & Framing Studio",
      "WebRTC Mobile QR Camera Pairing",
    ],
    accentHue: "#7aa7ff",
    liveUrl: "https://freescreenrecord.com/",
  },
  {
    id: "chuno",
    index: "02",
    title: "Chuno — Client Photo Proofing SaaS",
    clientOrType: "Founder / SaaS Product & Growth",
    year: "2026",
    tags: ["SaaS", "Next.js", "WhatsApp Flow", "Photography"],
    metricValue: "₹399–₹1,199",
    metricLabel: "Monthly SaaS plans for studios",
    summary:
      "A client photo proofing and selection platform built for photography studios to replace manual file filtering and in-person studio visits.",
    challenge:
      "Photography studios lost days chasing clients over WhatsApp and managing corrupted or mismatched image selections across hundreds of wedding photos.",
    solution:
      "Built a continuous 1-by-1 bulk upload pipeline with 6-digit PIN-protected WhatsApp-shareable client galleries, automated selection locks, and one-click ZIP export of originals.",
    deliverables: [
      "End-to-End SaaS Product & Pricing",
      "PIN-Protected Mobile Proofing UX",
      "Bulk Upload & One-Click ZIP Pipeline",
    ],
    accentHue: "#4f86ff",
    liveUrl: "https://photosync-nu.vercel.app/",
  },
  {
    id: "strata",
    index: "03",
    title: "Strata — Ancestry Analysis Platform",
    clientOrType: "Ongoing / Product & Architecture",
    year: "Ongoing",
    tags: ["Ongoing", "Data Viz", "Product Design", "Full Stack"],
    metricValue: "Ongoing",
    metricLabel: "Active build in progress",
    summary:
      "An ancestry analysis platform currently in active development—turning dense lineage and genomic datasets into clear, explorable visual stories.",
    challenge:
      "Ancestry and lineage tools often overwhelm users with raw tables and fragmented charts instead of intuitive, layered exploration.",
    solution:
      "Designing and engineering a structured, multi-layered analysis workspace that makes complex ancestry data readable, fast, and actionable.",
    deliverables: [
      "Information Architecture & UX",
      "Interactive Lineage Visualizations",
      "Full-Stack Platform Engineering",
    ],
    accentHue: "#9bbdff",
  },
];

export const NDA_WORK: NdaSummary = {
  count: "5+ NDA Projects",
  title: "Multidisciplinary Organizational Work",
  description:
    "Beyond public products, I've shipped 5+ confidential projects inside my organization—spanning engineering, design, product management, and forward-deployed execution. Having footprints across multiple functions lets me bridge gaps and move initiatives from ambiguity to shipped outcomes.",
  disciplines: [
    {
      role: "Development",
      detail: "Production frontend & full-stack systems shipped under tight timelines.",
    },
    {
      role: "Design",
      detail: "Interfaces, design systems, and user flows built for clarity and speed.",
    },
    {
      role: "Product Management",
      detail: "Scoping roadmaps, aligning stakeholders, and prioritizing revenue impact.",
    },
    {
      role: "FD (Forward Deployed)",
      detail: "Working directly on the ground with teams to ship, debug, and iterate fast.",
    },
  ],
};
