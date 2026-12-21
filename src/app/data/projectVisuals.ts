export interface VisualItem {
  label: string;
  type: 'wireframe' | 'userflow' | 'hifi' | 'research' | 'prototype';
  url: string;
  caption?: string;
}

export const projectVisuals: Record<string, VisualItem[]> = {
  // ── Coforge Trust AI ─────────────────────────────────────────────
  '13': [
    { label: 'Overview', type: 'hifi', url: '/portfolio/Trust AI/home.png', caption: 'Trust AI — Executive compliance & risk overview' },
    { label: 'Risk Dashboard', type: 'hifi', url: '/portfolio/Trust AI/TrustAI Dashboard only.png', caption: 'AI risk monitoring and alert triage dashboard' },
    { label: 'Applications', type: 'userflow', url: '/portfolio/Trust AI/All Applications.png', caption: 'Enterprise application portfolio and compliance posture' },
    { label: 'Guardrails', type: 'hifi', url: '/portfolio/Trust AI/Guardrails Configuration.png', caption: 'Policy enforcement and guardrails configuration' },
  ],

  // ── APEX FAC UK ──────────────────────────────────────────────────
  '5': [
    { label: 'Fund Manager', type: 'hifi', url: '/portfolio/APEX/FAC-Fund-Manager-Dashboard.png', caption: 'Fund Manager — real-time portfolio and performance dashboard' },
    { label: 'Fund Admin', type: 'hifi', url: '/portfolio/APEX/FAC-Fund-Admin-Dashboard.png', caption: 'Fund Administrator — operations and onboarding queue' },
    { label: 'Investors', type: 'userflow', url: '/portfolio/APEX/FAC-All-Investors.png', caption: 'Investor directory, KYC status, and DocuSign tracking' },
    { label: 'Audit Trail', type: 'hifi', url: '/portfolio/APEX/FAC-Audit-Trail.png', caption: 'Regulatory audit trail and activity log' },
  ],

  // ── Post Office UK ───────────────────────────────────────────────
  '4': [
    { label: 'Counter Home', type: 'hifi', url: '/portfolio/post office/Counter Terminal home-2.jpg', caption: 'Front-office Counter Terminal — branch home screen' },
    { label: 'Cash Drawer', type: 'userflow', url: '/portfolio/post office/Counter Terminal - Manage Cash Drawer-1.png', caption: 'Counter Terminal — manage cash drawer workflow' },
    { label: 'Back Office', type: 'hifi', url: '/portfolio/post office/Back Office - Cash Management - Branch Overview.jpg', caption: 'Back-office branch cash management overview' },
    { label: 'Design System', type: 'wireframe', url: '/portfolio/post office/PO-Design System 1.png', caption: 'Post Office UK — WCAG 2.1 AA component library' },
  ],

  // ── Together ─────────────────────────────────────────────────────
  '12': [
    { label: 'Behance Showcase', type: 'hifi', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/bc12b3247359115.69d8e98c0e341.jpg', caption: 'Together — cross-platform desktop curation & mobile discovery' },
    { label: 'Case Study', type: 'research', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/00c7a0247359115.69d8e98c0e8ae.jpg', caption: 'Full UX case study — persona, IA, competitive analysis & wireframes' },
    { label: 'Curator Web', type: 'hifi', url: '/portfolio/Together/Curator Landing Page (1).png', caption: 'Desktop curator workspace and exhibition management' },
    { label: 'Mobile Discovery', type: 'hifi', url: '/portfolio/Together/Mobile Landing Page.png', caption: 'Mobile event discovery with Ongoing/Upcoming/Finished filters' },
    { label: 'Persona Selection', type: 'userflow', url: '/portfolio/Together/Select Persona.png', caption: 'Visitor persona selection for tailored art storytelling' },
    { label: 'In-Gallery Scan', type: 'prototype', url: '/portfolio/Together/Scan QR Code.png', caption: 'In-gallery QR scan bridging physical artwork and digital context' },
  ],

  // ── British Airways ──────────────────────────────────────────────
  '26': [
    { label: 'Mobile Home', type: 'hifi', url: '/portfolio/British Airways/Home _ 1.2.png', caption: 'British Airways — mobile home and upcoming trip hub' },
    { label: 'Biometric Auth', type: 'userflow', url: '/portfolio/British Airways/Biometric login _ 1.1.png', caption: 'Friction-free biometric Executive Club sign-in' },
    { label: 'Flight Search', type: 'hifi', url: '/portfolio/British Airways/Search flights 1.1.png', caption: 'Flight search and cabin fare comparison' },
    { label: 'Booking & Pay', type: 'hifi', url: '/portfolio/British Airways/flight Payment 1.1.png', caption: 'Streamlined mobile payment and Avios checkout' },
  ],

  // ── Lidl & Kaufland ──────────────────────────────────────────────
  '27': [
    { label: 'Home & Offers', type: 'hifi', url: '/portfolio/Lidl & Kaufland/Lidl & Kaufland_Final_1.png', caption: 'Unified retail home and personalised weekly offers' },
    { label: 'Store Discovery', type: 'userflow', url: '/portfolio/Lidl & Kaufland/Lidl & Kaufland_Final_2.png', caption: 'Store locator, opening hours, and aisle availability' },
    { label: 'Shopping List', type: 'hifi', url: '/portfolio/Lidl & Kaufland/Lidl & Kaufland_Final_3.png', caption: 'Smart shopping list synced with in-store promotions' },
    { label: 'Digital Checkout', type: 'hifi', url: '/portfolio/Lidl & Kaufland/Lidl & Kaufland_Final_4.png', caption: 'Loyalty card scan and digital receipt archive' },
  ],

  // ── ADAZ ─────────────────────────────────────────────────────────
  '28': [
    { label: 'Landing Page', type: 'hifi', url: '/portfolio/ADAZ/Home Page.png', caption: 'ADAZ — responsive web landing page' },
    { label: 'Sitemap & IA', type: 'userflow', url: '/portfolio/ADAZ/sitemap.png', caption: 'ADAZ — information architecture and full sitemap' },
  ],

  // ── Quasar Marketplace ───────────────────────────────────────────
  '14': [
    { label: 'Marketplace Home', type: 'hifi', url: '/portfolio/Quasar/Home v-2.png', caption: 'Quasar Marketplace — enterprise AI discovery hub' },
    { label: 'Catalogue', type: 'hifi', url: '/portfolio/Quasar/Marketplace - 22.png', caption: 'Filterable AI accelerators and industry use-case catalogue' },
    { label: 'Case Study View', type: 'userflow', url: '/portfolio/Quasar/Case Study.png', caption: 'Business case study and ROI breakdown' },
    { label: 'Orion Accelerator', type: 'hifi', url: '/portfolio/Quasar/Orion-1.png', caption: 'Solution detail and deployment readiness' },
  ],

  // ── Coforge AI Studio ────────────────────────────────────────────
  '22': [
    { label: 'Studio Dashboard', type: 'hifi', url: '/portfolio/AI Studio/Dashboard.png', caption: 'Coforge AI Studio — centralised AI lifecycle dashboard' },
    { label: 'Workspace Home', type: 'hifi', url: '/portfolio/AI Studio/Home.png', caption: 'Unified entry point for models, prompts, and deployments' },
    { label: 'Prompt Creation', type: 'userflow', url: '/portfolio/AI Studio/Prompt Creation.png', caption: 'Interactive prompt creation and testing workbench' },
    { label: 'Memory Config', type: 'hifi', url: '/portfolio/AI Studio/Memory-1.png', caption: 'Agentic short-term and long-term memory configuration' },
  ],

  // ── GenAI Central ────────────────────────────────────────────────
  '15': [
    { label: 'Assistant Home', type: 'hifi', url: '/portfolio/Gen AI Central/home.png', caption: 'GenAI Central — enterprise AI assistant home' },
    { label: 'Knowledge Chat', type: 'hifi', url: '/portfolio/Gen AI Central/Gen AI Central-1.png', caption: 'Multi-LLM conversational search and summarisation' },
    { label: 'Document Insights', type: 'userflow', url: '/portfolio/Gen AI Central/Gen AI Central-2.png', caption: 'Document upload, citations, and structured output' },
  ],

  // ── AgentSphere ──────────────────────────────────────────────────
  '18': [
    { label: 'Agent Hub', type: 'hifi', url: '/portfolio/AgentSphere/Home.png', caption: 'AgentSphere — enterprise multi-agent orchestration hub' },
    { label: 'Marketplace', type: 'hifi', url: '/portfolio/AgentSphere/Agent Marketplace.png', caption: 'Reusable agent marketplace and capability cards' },
    { label: 'MCP Servers', type: 'userflow', url: '/portfolio/AgentSphere/MCP Servers - 1.png', caption: 'MCP server registry and tool integration' },
    { label: 'Observability', type: 'hifi', url: '/portfolio/AgentSphere/Observability-Home.png', caption: 'Live agent telemetry and deployment observability' },
  ],

  // ── RAG as a Service ─────────────────────────────────────────────
  '24': [
    { label: 'Pipeline Home', type: 'hifi', url: '/portfolio/RAG/Main.png', caption: 'RAG as a Service — pipeline overview' },
    { label: 'Data Ingestion', type: 'userflow', url: '/portfolio/RAG/Add Data Source.png', caption: 'Enterprise data source connectors and ingestion' },
    { label: 'RAG Playground', type: 'prototype', url: '/portfolio/RAG/RAG Playground.png', caption: 'Interactive retrieval and grounding playground' },
    { label: 'Analytics', type: 'hifi', url: '/portfolio/RAG/Analytics Dashboard.png', caption: 'Retrieval accuracy, latency, and token analytics' },
  ],

  // ── NEAR Wallet ──────────────────────────────────────────────────
  '1': [
    { label: 'Hero Showcase', type: 'hifi', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/ce7db7156542891.69d6060fa8ff9.jpg', caption: 'NEAR Wallet — mobile crypto wallet & account manager showcase' },
    { label: 'Full Case Study', type: 'research', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/1c28e1156542891.636935baec94f.jpg', caption: 'Full UX case study — stakeholder research, competitive quadrant, user flow & screen preview' },
  ],

  // ── Travel Booking Mobile App ─────────────────────────────────────
  '6': [
    { label: 'High-Fidelity', type: 'hifi', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/63e633109221181.5fcf2f6589e99.png', caption: 'Travel booking app final UI — published on Behance' },
  ],

  // ── Hotel Booking — Borderless Currency ──────────────────────────
  '9': [
    { label: 'High-Fidelity', type: 'hifi', url: 'https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/698f0e72618423.5bed510b7ebd3.png', caption: 'Hotel booking — final UI published on Behance' },
  ],
};

export const visualTypeLabel: Record<VisualItem['type'], string> = {
  wireframe: 'Wireframe',
  userflow: 'User Flow',
  hifi: 'High Fidelity',
  research: 'Research',
  prototype: 'Prototype',
};

export const visualTypeColor: Record<VisualItem['type'], string> = {
  wireframe: '#6B8CFF',
  userflow: '#4ADE80',
  hifi: 'var(--accent)',
  research: '#F472B6',
  prototype: '#A78BFA',
};
